const bcrypt=require('/opt/clover-runtime/node_modules/bcryptjs');
if(!process.env.TUXTECH_EDITOR_PASSWORD||!process.env.NODE_RED_CREDENTIAL_SECRET)throw Error('Configure as credenciais do editor e a chave de armazenamento.');
module.exports={uiPort:1880,httpAdminRoot:'/admin',httpNodeRoot:'/',flowFile:'flows.json',credentialSecret:process.env.NODE_RED_CREDENTIAL_SECRET,
 adminAuth:{type:'credentials',users:[{username:process.env.TUXTECH_EDITOR_USER||'admin',password:bcrypt.hashSync(process.env.TUXTECH_EDITOR_PASSWORD,12),permissions:'*'}]},
 editorTheme:{projects:{enabled:false}},functionExternalModules:false,logging:{console:{level:'info',metrics:false,audit:false}},contextStorage:{default:{module:'memory'}}};
