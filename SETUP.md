# 🚀 Guida Setup - Smart Exam Assist

## Passo 1: Installazione Dipendenze

```bash
npm install
```

## Passo 2: Configurazione Firebase

### 2.1 Crea Progetto Firebase

1. Vai su [Firebase Console](https://console.firebase.google.com/)
2. Clicca "Aggiungi progetto"
3. Inserisci nome progetto: `smart-exam-assist`
4. Segui la procedura guidata

### 2.2 Abilita Authentication

1. Nel menu laterale, vai su **Authentication**
2. Clicca **Get Started**
3. Vai su **Sign-in method**
4. Abilita **Email/Password**
5. Salva

### 2.3 Crea Database Firestore

1. Nel menu laterale, vai su **Firestore Database**
2. Clicca **Create database**
3. Scegli **Start in test mode** (per ora)
4. Scegli la location (es. `europe-west`)
5. Clicca **Enable**

### 2.4 Abilita Storage

1. Nel menu laterale, vai su **Storage**
2. Clicca **Get started**
3. Accetta le regole di default
4. Scegli la location (stessa di Firestore)

### 2.5 Ottieni Credenziali

1. Vai su **Project Settings** (icona ingranaggio)
2. Scorri fino a **Your apps**
3. Clicca sull'icona **Web** (`</>`)
4. Registra l'app con nome: `Smart Exam Assist`
5. Copia le credenziali

### 2.6 Configura il Progetto

Apri `src/firebase/config.js` e sostituisci:

```javascript
const firebaseConfig = {
  apiKey: "TUA_API_KEY",
  authDomain: "TUO_PROJECT_ID.firebaseapp.com",
  projectId: "TUO_PROJECT_ID",
  storageBucket: "TUO_PROJECT_ID.appspot.com",
  messagingSenderId: "TUO_MESSAGING_SENDER_ID",
  appId: "TUO_APP_ID"
};
```

## Passo 3: Configura Firestore Security Rules

1. Vai su **Firestore Database** > **Rules**
2. Copia il contenuto di `firestore.rules`
3. Incolla nelle regole
4. Clicca **Publish**

## Passo 4: Configura Storage Rules

1. Vai su **Storage** > **Rules**
2. Copia il contenuto di `storage.rules`
3. Incolla nelle regole
4. Clicca **Publish**

## Passo 5: Crea Utenti di Test

### 5.1 Crea Studente

**Opzione A: Tramite Firebase Console**

1. Vai su **Authentication** > **Users**
2. Clicca **Add user**
3. Email: `REG12345@university.com`
4. Password: `password123`
5. Clicca **Add user**

Poi crea documento in Firestore:

1. Vai su **Firestore Database**
2. Clicca **Start collection**
3. Collection ID: `students`
4. Document ID: (usa l'UID dell'utente appena creato)
5. Aggiungi campi:
   - `regNo` (string): `REG12345`
   - `name` (string): `Mario Rossi`
   - `department` (string): `Informatica`
   - `semester` (string): `3`
   - `createdAt` (timestamp): (data corrente)

**Opzione B: Usa la funzione registerStudent**

Apri la console del browser nella pagina di login e esegui:

```javascript
// Importa la funzione (dovrai adattare il percorso)
import { registerStudent } from './firebase/auth';
await registerStudent('REG12345', 'password123', 'Mario Rossi', 'Informatica', '3');
```

### 5.2 Crea Admin

1. Vai su **Authentication** > **Users**
2. Clicca **Add user**
3. Email: `admin@university.com`
4. Password: `admin123`
5. Clicca **Add user**

Poi crea documento in Firestore:

1. Vai su **Firestore Database**
2. Clicca **Start collection**
3. Collection ID: `admins`
4. Document ID: (usa l'UID dell'utente admin)
5. Aggiungi campi:
   - `email` (string): `admin@university.com`
   - `name` (string): `Admin Name`

## Passo 6: Avvia l'Applicazione

```bash
npm run dev
```

L'app si aprirà su `http://localhost:3000`

## Passo 7: Test

### Test Login Studente
- Email: `REG12345@university.com` (ma inserisci solo `REG12345` nel form)
- Password: `password123`

### Test Login Admin
- Email: `admin@university.com`
- Password: `admin123`

## 🔧 Risoluzione Problemi

### Errore: "Firebase: Error (auth/user-not-found)"
- Verifica che l'utente esista in Authentication
- Verifica che il documento esista in Firestore collection `students` o `admins`

### Errore: "Permission denied"
- Verifica le Firestore Security Rules
- Verifica le Storage Rules
- Assicurati che l'utente sia autenticato

### Errore: "Missing or insufficient permissions"
- Controlla che le regole Firestore permettano l'operazione
- Verifica che l'UID del documento corrisponda all'UID dell'utente autenticato

## 📝 Note Importanti

- Gli studenti usano il **Numero di Registrazione** per login, ma Firebase usa internamente il formato email
- Il formato email interno è: `REG12345@university.com`
- Assicurati che il campo `regNo` nel documento studente corrisponda al numero di registrazione usato per login
- Le segnalazioni sono in tempo reale grazie ai Firestore listeners

## ✅ Checklist Setup

- [ ] Firebase progetto creato
- [ ] Authentication abilitato (Email/Password)
- [ ] Firestore Database creato
- [ ] Storage abilitato
- [ ] Credenziali configurate in `config.js`
- [ ] Firestore Rules configurate
- [ ] Storage Rules configurate
- [ ] Utente studente creato
- [ ] Utente admin creato
- [ ] App avviata e funzionante

