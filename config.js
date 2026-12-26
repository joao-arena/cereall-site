// WhatsApp: só números, com 55 e DDD. Vídeos: link do YouTube de cada produto.
const CONFIG={
  whatsapp:'5555999845652',
  videos:{elevador:'',moega:'',interno:'',secador:'',vedacao:'',pecas:''},
  // Comparação de tempo do elevador: altura em metros, tempos em segundos.
  // Troque pelos tempos medidos e mude exemplo para false.
  subida:{altura:20,escada:180,elevador:60,exemplo:true},
  // Serviços feitos: endereço e chave pública do banco (Supabase). Esta chave pode ficar visível: quem protege são as regras do banco. Vazio = modo de teste, só neste aparelho.
  servicos:{url:'https://yjsxyyfwfrnutnvsfmmk.supabase.co',chave:'sb_publishable_Jg2LBAI2IZsExJYEGygv3A_eq5I642e'}
};
