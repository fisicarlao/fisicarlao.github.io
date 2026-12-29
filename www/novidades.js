// Aba Novidades: vídeo grátis e avisos do professor.
// VIDEO: um só, fica no topo. Para tirar, use null.
// NOVIDADES: a mais recente primeiro. Cada aviso novo precisa de um "id" que nunca foi usado:
// é ele que faz a bolinha vermelha aparecer para o aluno. Data no formato AAAA-MM-DD.
window.VIDEO = {id:"video-notacao-cientifica", titulo:"Aula extra: Notação Científica", url:"https://www.youtube.com/live/iDTLC0HgGl4"};

window.NOVIDADES = [
  {id:"formulas-revisadas", data:"2026-12-28", emoji:"✅", titulo:"Fórmulas revisadas", texto:"Revisamos os textos, os exemplos e as dicas das fórmulas do app. Bons estudos!"}
];

// EXTRAS: arquivos grátis para baixar, na aba Novidades, entre o vídeo e os avisos. Item sem "arquivo" não aparece para o aluno.
// A imagem fica em www/extras/ (PNG, 512 x 512, fundo transparente) e entra na lista ARQUIVOS do sw.js.
window.EXTRAS = [
  {id:"figurinha-carlao-chegou", titulo:"Figurinha “Ô Ô Ô, o Carlão chegou!”", arquivo:"extras/figurinha-carlao-chegou.png"}
];
