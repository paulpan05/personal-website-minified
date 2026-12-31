# Judge image: g++ / OpenJDK 21 / Python 3 / Go / Node.js on Debian trixie.
# linux/amd64 required by Cloudflare Containers.
# Estimated size: ~1.2-1.6 GB (JDK + Go + g++ dominate). Needs an instance
# type with >= 4 GB disk (basic or larger); standard-1 recommended for
# compile speed. See ../judge-report.md.
FROM --platform=linux/amd64 debian:trixie-slim

ENV DEBIAN_FRONTEND=noninteractive \
    PORT=8080 \
    NODE_ENV=production

RUN apt-get update \
 && apt-get install -y --no-install-recommends \
      g++ \
      openjdk-21-jdk-headless \
      python3 \
      golang-go \
      nodejs \
      util-linux \
      ca-certificates \
 && rm -rf /var/lib/apt/lists/*

# Prebuild the Go stdlib (as root, so the judge user cannot modify it)
# with the same flags and env server.js compiles with.
RUN CGO_ENABLED=0 GO111MODULE=off GOTOOLCHAIN=local GOCACHE=/opt/gocache \
      go build -trimpath std \
 && chmod -R a-w,a+rX /opt/gocache

RUN useradd --create-home --uid 10001 judge
WORKDIR /app
COPY server.js /app/server.js
USER judge

EXPOSE 8080
HEALTHCHECK --interval=30s --timeout=3s --retries=3 \
  CMD node -e "fetch('http://127.0.0.1:8080/health').then(r=>process.exit(r.ok?0:1)).catch(()=>process.exit(1))"
CMD ["node", "/app/server.js"]
