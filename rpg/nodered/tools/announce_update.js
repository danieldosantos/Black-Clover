/* Uso no container Node-RED: node announce_update.js /caminho/aviso.json.
 * Exige {key,body}. Destino fixo na configuração ANNOUNCEMENT_GROUP_JID. */
const fs=require('node:fs');
const {enqueueAnnouncement}=require('./update_flow');
async function main(){
 if(!process.argv[2])throw Error('Informe o arquivo JSON com key e body.');
 const notice=JSON.parse(fs.readFileSync(process.argv[2],'utf8'));
 const flows=JSON.parse(fs.readFileSync('/data/flows.json','utf8'));
 console.log(JSON.stringify(await enqueueAnnouncement(flows,notice)));
}
main().catch(e=>{console.error(e.message);process.exitCode=1;});
