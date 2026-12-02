FROM nodered/node-red:4.1.1
USER root
WORKDIR /opt/clover-runtime
COPY rpg/deploy/package.json ./package.json
RUN npm install --omit=dev --no-audit --no-fund
COPY rpg/nodered/black-clover-completo.json /opt/clover/flows.public.json
COPY rpg/nodered/bootstrap.sql /opt/clover/bootstrap.sql
COPY rpg/nodered/runtime /opt/clover/runtime
COPY rpg/deploy/settings.js rpg/deploy/init.js rpg/deploy/entrypoint.sh /opt/clover/
RUN chmod 755 /opt/clover/entrypoint.sh && chown -R node-red:node-red /opt/clover /opt/clover-runtime
WORKDIR /usr/src/node-red
USER node-red
ENTRYPOINT ["/opt/clover/entrypoint.sh"]
CMD ["npm","--no-update-notifier","--no-fund","start","--","--userDir","/data","--settings","/opt/clover/settings.js"]
