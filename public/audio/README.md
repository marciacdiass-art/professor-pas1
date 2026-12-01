# Áudios pré-gravados (opcional)

Por padrão o Claudezinho fala via síntese de voz (Web Speech API) ou `/api/tts` (ElevenLabs).
Se quiser falas gravadas com voz própria para as reações curtas, coloque arquivos `.mp3`/`.ogg`
aqui e mapeie-os em `lib/avatar-config.ts → audioClips`:

```ts
audioClips: {
  acerto: "/audio/acerto.mp3",  // tocado em acertos
  erro: "/audio/erro.mp3",      // tocado em erros
  branco: "/audio/branco.mp3",  // tocado quando o aluno deixa em branco
},
```

O lip-sync desses arquivos é calculado em tempo real pelo RMS do áudio (AnalyserNode),
então qualquer gravação funciona sem marcação manual. Chaves sem arquivo usam o TTS.
