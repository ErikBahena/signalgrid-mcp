FROM node:22-alpine
WORKDIR /app
COPY package.json bin/signalgrid-mcp.mjs ./
RUN mkdir -p bin && mv signalgrid-mcp.mjs bin/signalgrid-mcp.mjs
ENTRYPOINT ["node", "bin/signalgrid-mcp.mjs"]
