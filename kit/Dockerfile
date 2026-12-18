FROM node:24-alpine
WORKDIR /app
COPY --chown=node:node . .
RUN mkdir -p /data && chown node:node /data
ENV DATA_DIR=/data
USER node
VOLUME /data
EXPOSE 3000
CMD ["node","server.mjs"]
