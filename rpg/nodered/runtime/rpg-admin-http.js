/* Carregado pela paleta antes dos flows. Sobrevive ao settings regenerado pelo ERP. */
module.exports=function(RED){
 const bcrypt=require('/data/node_modules/bcryptjs');
 const {create}=require('/data/tuxtech-v11/rpg-admin-auth');
 const username=process.env.TUXTECH_EDITOR_USER||'admin';
 const hash=process.env.TUXTECH_EDITOR_PASSWORD_HASH||bcrypt.hashSync(process.env.TUXTECH_EDITOR_PASSWORD||'',12);
 const guard=create({username,hash,bcrypt});
 RED.httpNode.use(guard);
 RED.nodes.registerType('rpg-admin-http',function(config){RED.nodes.createNode(this,config);});
};
