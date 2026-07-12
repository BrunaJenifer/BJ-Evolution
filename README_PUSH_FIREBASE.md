# BJ Evolution - Push real com Firebase

As notificações que chegam com o PWA fechado dependem de backend. O frontend sozinho não consegue agendar push real quando o navegador está fechado.

## 1. Criar Firebase

1. Crie um projeto no Firebase.
2. Ative Firebase Cloud Messaging.
3. Ative Firestore.
4. Ative Cloud Functions.
5. Gere uma Web Push certificate key em Project Settings > Cloud Messaging.

## 2. Configurar o frontend

Edite `env.js` no deploy com os dados públicos do app web Firebase:

```js
window.BJ_EVOLUTION_ENV = {
  firebase: {
    apiKey: "...",
    authDomain: "...",
    projectId: "...",
    storageBucket: "...",
    messagingSenderId: "...",
    appId: "...",
    measurementId: "...",
    vapidKey: "..."
  },
  backend: {
    baseUrl: "https://REGIAO-PROJETO.cloudfunctions.net"
  },
  features: {
    firebaseMessaging: true,
    openAiCoach: true
  }
};
```

Essas chaves do Firebase Web App são públicas. A chave privada do OpenAI fica somente em `backend/functions/.env`.

## 3. Configurar backend

Na pasta `backend/functions`, copie `.env.example` para `.env` e preencha:

```txt
OPENAI_API_KEY=
OPENAI_MODEL=gpt-4.1-mini
APP_PUBLIC_BASE_URL=https://seuusuario.github.io/bj-evolution/
ALLOWED_ORIGIN=https://seuusuario.github.io
```

Depois:

```bash
npm install
firebase deploy --only functions,hosting
```

## 4. iPhone

No iPhone, notificações Web Push só funcionam para PWA instalado:

1. Abrir no Safari.
2. Compartilhar.
3. Adicionar à Tela de Início.
4. Abrir pelo ícone instalado.
5. Tocar em "Ativar notificações".

## 5. Diagnóstico

No app, abra Notificações e confira:

- PWA instalada;
- permissão;
- service worker;
- token registrado;
- último push enviado;
- último push recebido.
