'use client'

import { useEffect, useRef } from 'react'
import { Compartment, EditorState } from '@codemirror/state'
import {
  EditorView,
  keymap,
  lineNumbers,
  highlightActiveLine,
  highlightActiveLineGutter,
  drawSelection,
  rectangularSelection,
} from '@codemirror/view'
import {
  defaultKeymap,
  history,
  historyKeymap,
  indentWithTab,
} from '@codemirror/commands'
import {
  bracketMatching,
  foldGutter,
  foldKeymap,
  indentOnInput,
  indentUnit,
  syntaxHighlighting,
  HighlightStyle,
} from '@codemirror/language'
import {
  autocompletion,
  closeBrackets,
  closeBracketsKeymap,
  completeAnyWord,
  completionKeymap,
  type CompletionContext,
  type CompletionResult,
} from '@codemirror/autocomplete'
import { searchKeymap, highlightSelectionMatches } from '@codemirror/search'
import type { Extension } from '@codemirror/state'
import { tags } from '@lezer/highlight'
import type { JudgeLanguage } from '@/lib/study/types'

/**
 * CodeMirror 6 editor for DSA practice. Loaded via next/dynamic from
 * DsaSection so non-practice pages never pay its bundle. Theme colors
 * reference the site design tokens (CSS custom properties), so light
 * and dark swap with prefers-color-scheme like everything else.
 * Real compiler diagnostics come from the judge Check mode, not a
 * fake in-browser linter.
 */

// Language packs load on demand so the editor chunk only carries the
// language actually in use (each pack ships its own Lezer parser).
const LANGUAGE_LOADERS: Record<JudgeLanguage, () => Promise<Extension>> = {
  cpp: async () => (await import('@codemirror/lang-cpp')).cpp(),
  java: async () => (await import('@codemirror/lang-java')).java(),
  python: async () => (await import('@codemirror/lang-python')).python(),
  go: async () => (await import('@codemirror/lang-go')).go(),
  javascript: async () =>
    (await import('@codemirror/lang-javascript')).javascript(),
}

const KEYWORDS: Record<JudgeLanguage, string[]> = {
  cpp: [
    'int', 'long long', 'vector', 'string', 'sort', 'cin', 'cout', 'return',
    'for', 'while', 'if', 'else', 'struct', 'class', 'auto', 'const',
    'unordered_map', 'unordered_set', 'map', 'set', 'queue', 'stack',
    'priority_queue', 'pair', 'push_back', 'size', 'begin', 'end',
    'ios::sync_with_stdio(false)', 'cin.tie(nullptr)',
  ],
  java: [
    'public', 'class', 'static', 'void', 'int', 'long', 'String', 'return',
    'for', 'while', 'if', 'else', 'new', 'BufferedReader', 'StringBuilder',
    'ArrayList', 'HashMap', 'HashSet', 'Arrays.sort', 'System.out.println',
  ],
  python: [
    'def', 'return', 'for', 'while', 'if', 'elif', 'else', 'import', 'from',
    'class', 'lambda', 'range', 'len', 'sorted', 'sys.stdin.read',
    'map(int,', 'print', 'append', 'heapq', 'collections.deque',
  ],
  go: [
    'func', 'var', 'const', 'for', 'range', 'if', 'else', 'return', 'make',
    'append', 'len', 'sort.Slice', 'bufio.NewReader', 'fmt.Println', 'int',
    'int64', 'string', '[]int',
  ],
  javascript: [
    'const', 'let', 'function', 'return', 'for', 'while', 'if', 'else',
    'console.log', 'require', 'Array', 'Map', 'Set', 'sort', 'push',
    'length', 'Math.max', 'Math.min',
  ],
}

function keywordSource(language: JudgeLanguage) {
  return (context: CompletionContext): CompletionResult | null => {
    const word = context.matchBefore(/[\w.:]+/)
    if (!word || (word.from === word.to && !context.explicit)) return null
    return {
      from: word.from,
      options: KEYWORDS[language].map((label) => ({
        label,
        type: 'keyword',
      })),
      validFor: /^[\w.:]*$/,
    }
  }
}

const highlightStyle = HighlightStyle.define([
  { tag: tags.keyword, color: 'var(--accent)', fontWeight: '600' },
  { tag: [tags.string, tags.special(tags.string)], color: 'var(--teal)' },
  { tag: [tags.number, tags.bool, tags.null], color: 'var(--amber)' },
  { tag: tags.comment, color: 'var(--dim)', fontStyle: 'italic' },
  { tag: [tags.typeName, tags.className, tags.namespace], color: 'var(--accent)' },
  { tag: [tags.function(tags.variableName), tags.function(tags.propertyName)], color: 'var(--text)', fontWeight: '600' },
  { tag: tags.operator, color: 'var(--dim)' },
  { tag: tags.punctuation, color: 'var(--dim)' },
  { tag: tags.invalid, color: 'var(--red)' },
])

const editorTheme = EditorView.theme({
  '&': {
    color: 'var(--text)',
    backgroundColor: 'var(--surface)',
    fontSize: 'var(--study-editor-font-size, 15px)',
    height: '100%',
  },
  '.cm-content': {
    fontFamily: 'var(--font-plex-mono), ui-monospace, monospace',
    caretColor: 'var(--accent)',
    padding: '0.75rem 0',
  },
  '.cm-gutters': {
    backgroundColor: 'var(--surface2)',
    color: 'var(--dim)',
    borderRight: '1px solid var(--border)',
    fontFamily: 'var(--font-plex-mono), ui-monospace, monospace',
  },
  '.cm-activeLine': { backgroundColor: 'var(--surface2)' },
  '.cm-activeLineGutter': { backgroundColor: 'var(--surface2)', color: 'var(--text)' },
  '&.cm-focused': { outline: '2px solid var(--accent)', outlineOffset: '-2px' },
  '.cm-selectionBackground, &.cm-focused .cm-selectionBackground': {
    backgroundColor: 'var(--amber-bg)',
  },
  '.cm-cursor': { borderLeftColor: 'var(--accent)' },
  '.cm-tooltip': {
    backgroundColor: 'var(--surface)',
    border: '1px solid var(--border)',
    color: 'var(--text)',
    fontFamily: 'var(--font-plex-mono), ui-monospace, monospace',
  },
  '.cm-tooltip-autocomplete ul li[aria-selected]': {
    backgroundColor: 'var(--accent)',
    color: 'var(--on-accent)',
  },
  '.cm-panels': {
    backgroundColor: 'var(--surface2)',
    color: 'var(--text)',
  },
  '.cm-search input, .cm-search button': {
    fontFamily: 'var(--font-plex-mono), ui-monospace, monospace',
  },
})

export interface CodeEditorProps {
  language: JudgeLanguage
  value: string
  onChange: (next: string) => void
  readOnly?: boolean
  fontSize: number
  onSubmit?: () => void
  onRun?: () => void
  ariaLabel: string
}

export default function CodeEditor({
  language,
  value,
  onChange,
  readOnly = false,
  fontSize,
  onSubmit,
  onRun,
  ariaLabel,
}: CodeEditorProps) {
  const hostRef = useRef<HTMLDivElement>(null)
  const viewRef = useRef<EditorView | null>(null)
  const languageCompartment = useRef(new Compartment())
  const readOnlyCompartment = useRef(new Compartment())
  const ariaCompartment = useRef(new Compartment())
  // External value syncs (draft restore / language swap) must not
  // echo back through onChange: that would overwrite the restored
  // draft with the starter under the new key (F-11).
  const syncingExternalRef = useRef(false)
  const callbacksRef = useRef({ onChange, onSubmit, onRun })
  useEffect(() => {
    callbacksRef.current = { onChange, onSubmit, onRun }
  })
  const lastEmittedRef = useRef(value)

  // Create once; language/readOnly swap via compartments, external
  // value changes (draft restore, language switch) sync below.
  useEffect(() => {
    if (!hostRef.current) return
    const state = EditorState.create({
      doc: lastEmittedRef.current,
      extensions: [
        lineNumbers(),
        highlightActiveLineGutter(),
        highlightActiveLine(),
        foldGutter(),
        history(),
        drawSelection(),
        rectangularSelection(),
        bracketMatching(),
        closeBrackets(),
        indentOnInput(),
        indentUnit.of('    '),
        EditorState.tabSize.of(4),
        highlightSelectionMatches(),
        autocompletion({
          override: [keywordSource(language), completeAnyWord],
          activateOnTyping: true,
        }),
        syntaxHighlighting(highlightStyle),
        editorTheme,
        languageCompartment.current.of([]),
        readOnlyCompartment.current.of([
          EditorState.readOnly.of(readOnly),
          EditorView.editable.of(!readOnly),
        ]),
        keymap.of([
          {
            key: 'Mod-Enter',
            run: () => {
              callbacksRef.current.onSubmit?.()
              return true
            },
          },
          {
            key: "Mod-'",
            run: () => {
              callbacksRef.current.onRun?.()
              return true
            },
          },
          {
            // Esc leaves the editor (Tab indents inside it) so
            // keyboard users are never trapped.
            key: 'Escape',
            run: (view) => {
              view.contentDOM.blur()
              return true
            },
          },
          ...closeBracketsKeymap,
          ...defaultKeymap,
          ...searchKeymap,
          ...historyKeymap,
          ...foldKeymap,
          ...completionKeymap,
          indentWithTab,
        ]),
        EditorView.updateListener.of((update) => {
          if (update.docChanged && !syncingExternalRef.current) {
            const next = update.state.doc.toString()
            lastEmittedRef.current = next
            callbacksRef.current.onChange(next)
          }
        }),
        ariaCompartment.current.of(
          EditorView.contentAttributes.of({ 'aria-label': ariaLabel }),
        ),
      ],
    })
    const view = new EditorView({ state, parent: hostRef.current })
    viewRef.current = view
    return () => {
      view.destroy()
      viewRef.current = null
    }
    // Mount-only: props flow through compartments/effects below.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  useEffect(() => {
    let cancelled = false
    void LANGUAGE_LOADERS[language]().then((extension) => {
      const view = viewRef.current
      if (cancelled || !view) return
      view.dispatch({
        effects: [languageCompartment.current.reconfigure(extension)],
      })
    })
    return () => {
      cancelled = true
    }
  }, [language])

  useEffect(() => {
    const view = viewRef.current
    if (!view) return
    view.dispatch({
      effects: [
        readOnlyCompartment.current.reconfigure([
          EditorState.readOnly.of(readOnly),
          EditorView.editable.of(!readOnly),
        ]),
      ],
    })
  }, [readOnly])

  useEffect(() => {
    const view = viewRef.current
    if (!view) return
    view.dispatch({
      effects: [
        ariaCompartment.current.reconfigure(
          EditorView.contentAttributes.of({ 'aria-label': ariaLabel }),
        ),
      ],
    })
  }, [ariaLabel])

  // External value (draft hydration / language draft swap).
  useEffect(() => {
    const view = viewRef.current
    if (!view || value === lastEmittedRef.current) return
    lastEmittedRef.current = value
    syncingExternalRef.current = true
    try {
      view.dispatch({
        changes: { from: 0, to: view.state.doc.length, insert: value },
      })
    } finally {
      syncingExternalRef.current = false
    }
  }, [value])

  return (
    <div
      ref={hostRef}
      className="study-code-editor-host"
      style={
        { '--study-editor-font-size': `${fontSize}px` } as React.CSSProperties
      }
    />
  )
}

/** Read-only highlighted reference code (same theme, no editing). */
export function ReferenceCode({
  language,
  code,
}: {
  language: JudgeLanguage
  code: string
}) {
  const hostRef = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (!hostRef.current) return
    const languageCompartment = new Compartment()
    const view = new EditorView({
      state: EditorState.create({
        doc: code,
        extensions: [
          lineNumbers(),
          syntaxHighlighting(highlightStyle),
          editorTheme,
          languageCompartment.of([]),
          EditorState.readOnly.of(true),
          EditorView.editable.of(false),
        ],
      }),
      parent: hostRef.current,
    })
    let cancelled = false
    void LANGUAGE_LOADERS[language]().then((extension) => {
      if (cancelled) return
      view.dispatch({
        effects: [languageCompartment.reconfigure(extension)],
      })
    })
    return () => {
      cancelled = true
      view.destroy()
    }
  }, [code, language])
  return <div ref={hostRef} className="study-reference-code" />
}
