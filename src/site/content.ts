export type LangCode = 'it' | 'en'

export interface PrivacySection {
  heading?: string
  paragraphs?: string[]
  bullets?: { label?: string; text: string }[]
}

export interface PrivacyDoc {
  title: string
  lastUpdated: string
  intro: string
  sections: PrivacySection[]
  contact: { heading: string; text: string; email: string }
}

export interface AppPrivacy {
  appName: string
  packageId: string
  docs: Record<LangCode, PrivacyDoc>
}

export const langLabels: Record<LangCode, string> = {
  it: 'Italiano',
  en: 'English',
}

const airportshift: AppPrivacy = {
  appName: 'AirportShift',
  packageId: 'com.aleblaks.TurniAeroporto',
  docs: {
    it: {
      title: "Informativa sulla Privacy — AirportShift",
      lastUpdated: "Ultimo aggiornamento: 2 dicembre 2026",
      intro:
        "Questo documento è disponibile in italiano e in inglese. In caso di differenze prevale la versione italiana.\n\nAirportShift legge il PDF dei tuoi turni e te li mostra in calendario. Funziona sul tuo dispositivo. L'unica eccezione è Richieste e segnalazioni, la pagina da cui proponi idee e segnali problemi. Questa informativa spiega quali dati tratta e, soprattutto, dove restano.",
      sections: [
        {
          heading: "1. I dati restano sul dispositivo",
          paragraphs: [
            "Il tuo nome e cognome, i turni importati e quelli modificati a mano, i colori e le preferenze che scegli, i turni che ti condividono i colleghi, la versione dell'app e la data in cui l'hai aperta la prima volta sono salvati dentro l'app, sul dispositivo. Quei dati non vengono trasmessi a me né a nessun altro, salvo quanto descritto nella sezione 2. L'app si collega a un server solo se usi Richieste e segnalazioni, e invia soltanto quello che scrivi o alleghi lì, più i dati del telefono indicati nella sezione 2 quando segnali un problema e, se attivi le notifiche, l'indirizzo per riceverle.",
            "Non c'è un account, non serve registrarsi, non c'è alcuna analitica o tracciamento pubblicitario. L'app non profila e non crea identificatori per seguirti fra applicazioni o siti.",
            "Se hai attivo il backup del dispositivo (iCloud o Google), i dati dell'app rientrano in quel backup insieme al resto del telefono. È gestito dal sistema operativo secondo le condizioni di Apple o Google, non da AirportShift.",
          ],
        },
        {
          heading: "2. Richieste e segnalazioni",
          paragraphs: [
            "Dal menu in alto di Impostazioni («Idee e suggerimenti», «Segnala un problema») puoi proporre idee, segnalare problemi, votare e commentare le richieste degli altri. È l'unica parte dell'app che usa un server, e non invia niente dei tuoi turni. Si collega quando usi quelle pagine; all'apertura delle Impostazioni, se le hai già usate, per sapere se una tua richiesta ha una risposta nuova (il pallino sul menu); all'avvio solo se hai attivato le notifiche e il loro indirizzo è cambiato. Mai in background. A notifiche attive, inoltre, a ogni avvio e quando cambi lingua l'app chiede l'indirizzo al servizio di notifiche di Expo (vedi «Notifiche» qui sotto).",
            "Cosa si invia, e solo quando lo fai tu:",
          ],
          bullets: [
            { text: "per le idee: il nickname che scegli, il titolo e il testo, i tuoi commenti;" },
            { text: "per i problemi: la descrizione, il modello del telefono, la versione del sistema operativo e la versione dell'app (te li mostro prima dell'invio) e, se la aggiungi, un'immagine scelta dalla galleria. L'app la rimpicciolisce e la ricodifica prima di inviarla, così perde i dati nascosti della foto, come la posizione. Sceglie l'immagine il selettore del sistema: l'app riceve solo quella che tocchi, non il resto della galleria;" },
            { text: "i voti e le segnalazioni che fai. Col voto parte anche il nickname che hai già usato per idee o commenti, se ne hai uno: serve solo a scrivere la notifica a chi ha proposto l'idea e non viene salvato;" },
            { text: "se attivi le notifiche: l'indirizzo per le notifiche del telefono, la lingua dell'app e quali gruppi di notifiche vuoi ricevere;" },
            { text: "un codice casuale che il server assegna al telefono alla prima azione, per riconoscere le tue richieste e i tuoi voti senza un account. Viaggia verso il server solo insieme alle tue azioni; sul telefono resta dentro l'app e non entra mai nelle condivisioni (QR per i colleghi, Balance Life, widget, orologio). Sul server se ne conserva solo una versione trasformata (hash), da cui non si risale al codice." },
          ],
        },
        {
          paragraphs: [
            "Cosa è privato: le segnalazioni di problemi le vediamo solo tu e io (e i telefoni che uso per rispondere). Nessun altro utente le vede, né sa che esistono. Modello del telefono, sistema e immagine li vedo solo io: a te nella scheda non vengono mostrati di nuovo. Uno screenshot può contenere i tuoi dati: guarda cosa mostra prima di allegarlo.",
            "Cosa è pubblico: le idee e i loro commenti sono visibili a tutti gli utenti dell'app, con il nickname e una sigla anonima ricavata dal codice del telefono, che serve a chi vuole nascondere tutto ciò che scrive un autore. Gli altri utenti vedono i voti solo come totale. Chi ha proposto l'idea, se ha attivato le notifiche, riceve il nickname dei primi votanti («Anna ha votato la tua idea», oppure «Qualcuno» se il votante non ha un nickname), poi solo i traguardi («La tua idea ha raggiunto 10 voti»).",
            "Non scrivere dati personali — nome e cognome, email, numero di telefono, indirizzi — né nel nickname né nei testi: tutto quello che invii come idea o commento diventa pubblico. Il servizio respinge da sé email, numeri di telefono e collegamenti.",
            "Moderazione: un filtro automatico respinge le parole offensive. Chiunque può segnalare un contenuto, che dopo poche segnalazioni viene nascosto finché non lo controllo. Io posso nascondere o cancellare richieste e commenti, cambiarne lo stato e rispondere: alle idee pubblicamente, ai problemi solo a chi li ha segnalati.",
            "Indirizzo IP: come ogni collegamento a internet, ogni richiesta porta con sé l'indirizzo IP del telefono. Il server non lo salva: lo usa solo per limitare quante azioni si possono fare in un giorno dalla stessa rete, contro gli abusi. Conserva invece un valore calcolato dall'indirizzo insieme alla data e a una chiave segreta, così lo stesso indirizzo dà un valore diverso ogni giorno; con IPv6 il calcolo usa la rete, non l'indirizzo esatto. Questi contatori si cancellano il giorno dopo, e le copie di sicurezza automatiche del database li tengono al massimo altri 7 giorni. Chi avesse la chiave potrebbe in teoria risalire a un indirizzo IPv4 provandoli tutti: la chiave è custodita sul server e non serve ad altro.",
            "Conservazione: puoi cancellare quando vuoi le tue idee, insieme ai loro commenti e voti, da «Le mie», i tuoi commenti con una pressione lunga e le tue segnalazioni di problemi scorrendo la riga in «Segnala un problema». L'immagine di un problema si cancella appena lo chiudo. Le richieste chiuse — fatte, rifiutate o doppioni — si cancellano da sole 12 mesi dopo la chiusura. Se disinstalli l'app il codice del telefono va perso e da lì non puoi più cancellarle: scrivimi indicando quali sono e lo faccio io.",
            "Il server è un servizio di Cloudflare, Inc. (Stati Uniti), che lo gestisce per mio conto come responsabile del trattamento. Il database è in Europa, ma Cloudflare può trattare i dati anche fuori dall'Unione europea, con le garanzie previste dal Regolamento europeo indicate nel suo accordo sul trattamento dei dati.",
            "Notifiche: sono facoltative e si attivano da Impostazioni › Notifiche o dopo il primo invio. Ti avvisano quando una tua richiesta cambia stato o riceve una risposta, un commento o dei voti, e quando un'idea che hai votato va in lavorazione o viene realizzata. Il server conserva l'indirizzo per le notifiche legato al codice del telefono e lo cancella quando le spegni o quando il servizio di notifiche non lo riconosce più. Le consegna tramite il servizio di notifiche di Expo (650 Industries, Inc., Stati Uniti) e il servizio di notifiche di Apple su iPhone o Firebase Cloud Messaging di Google su Android. Per ottenere l'indirizzo, quando le attivi, a ogni avvio e quando cambi lingua l'app invia direttamente a Expo il codice che Apple o Google assegnano al telefono per le notifiche, un identificativo casuale dell'installazione dell'app e il nome dell'app; nessun dato dei tuoi turni. Il testo della notifica passa da questi servizi e può contenere il titolo della richiesta, il nickname di chi commenta o vota, il testo del commento e la risposta dello sviluppatore, anche quella a una tua segnalazione privata.",
            "Base giuridica: la tua scelta di usare questa funzione; per l'indirizzo IP, il legittimo interesse a evitare abusi.",
          ],
        },
        {
          heading: "3. Il PDF dei turni",
          paragraphs: [
            "L'app legge un PDF solo quando lo scegli tu, o quando lo apri con AirportShift da un'altra app. Lo analizza sul dispositivo, con una libreria incorporata nell'app: il file non viene inviato da nessuna parte e non serve una connessione.",
            "Il nome che inserisci serve a trovare la tua riga nel PDF. Del PDF l'app conserva solo quella riga, cioè i tuoi turni. I nomi degli altri dipendenti servono solo a mostrarti l'elenco da cui scegliere il tuo, se l'app non ti trova da sola, e non vengono salvati. Il file stesso non viene copiato.",
          ],
        },
        {
          heading: "4. Calendario",
          paragraphs: [
            "La sincronizzazione col calendario è facoltativa. Se la attivi, l'app ti chiede il permesso di accedere al calendario e vi scrive un evento per ogni giorno, con il turno, l'orario e il codice. Lo scrive nel calendario che scegli tu, oppure in uno dedicato, «Turni aeroporto», che crea sul dispositivo.",
            "Se quel calendario è collegato a un account (iCloud, Google o un altro), sarà il suo fornitore a sincronizzare gli eventi fra i tuoi dispositivi: da lì in poi si applica la sua informativa.",
            "L'app legge gli eventi del calendario solo per riconoscere quelli che ha creato lei, così da aggiornarli senza mai toccare gli altri.",
          ],
        },
        {
          heading: "5. Fotocamera",
          paragraphs: [
            "L'app usa la fotocamera solo mentre inquadri il QR di un collega. Le immagini vengono analizzate al momento per leggere il codice: non viene scattata né salvata alcuna foto.",
          ],
        },
        {
          heading: "6. Condivisione con i colleghi",
          paragraphs: [
            "Il QR che mostri a un collega contiene il tuo nome e i turni del mese a schermo, compresi i giorni che hai segnato come impegnati — senza il motivo, che l'app non conosce. Non passa da alcun server: va dal tuo schermo alla fotocamera dell'altro telefono.",
            "Chi lo inquadra conserva quei turni sul proprio dispositivo per 36 ore, oppure finché non li rimuove se hai scelto di condividerli in modo permanente. Allo stesso modo, i turni che ricevi da un collega restano solo sul tuo.",
          ],
        },
        {
          heading: "7. Balance Life, widget e smartwatch",
          paragraphs: [
            "Su iPhone, AirportShift tiene una copia dei tuoi turni — senza il tuo nome — in uno spazio del dispositivo condiviso con Balance Life, l'altra app dello stesso sviluppatore, così che Balance Life possa leggerli se la installi. Dallo stesso spazio li legge anche Conti, un'altra app dello stesso sviluppatore, per calcolare le ore lavorate, se la installi. Puoi disattivare la condivisione in Impostazioni › Turni e scegliere se eliminare la copia: vale per entrambe le app. Su Android i turni passano a Balance Life solo se premi il pulsante apposito.",
            "I widget della schermata Home mostrano i tuoi turni e le tue statistiche: per farlo l'app ne scrive una copia, senza il tuo nome, in un file che resta sul dispositivo (su iPhone, nello stesso spazio condiviso).",
            "Se hai un Apple Watch abbinato all'iPhone, l'app gli invia una versione ridotta degli stessi dati — i prossimi 7 giorni, le ore del mese, le fasce orarie — attraverso il collegamento diretto fra i due dispositivi (WatchConnectivity). Anche questa copia resta sui tuoi dispositivi: non passa da alcun server.",
            "Se hai un orologio Wear OS abbinato al telefono Android, l'app gli invia la stessa versione ridotta tramite i servizi di Google Play per gli smartwatch (Data Layer). Di norma viaggia direttamente fra telefono e orologio; quando i due non sono collegati direttamente (per esempio l'orologio è solo in Wi-Fi), Google può recapitarla attraverso i propri server, cifrata end-to-end. Il server di AirportShift non riceve questi dati: serve solo a Richieste e segnalazioni.",
            "Se attivi le notifiche o la Live Activity del turno (Impostazioni › Notifiche e Live Activity, tutte spente di default), l'app programma sul telefono i promemoria con gli orari dei tuoi turni e mostra l'orario del turno in corso sulla schermata di blocco e, se c'è, sull'Apple Watch. Sono notifiche locali: create e consegnate dal sistema del telefono, senza alcun server.",
            "Una volta in Balance Life, i turni seguono l'informativa di Balance Life.",
          ],
        },
        {
          heading: "8. Quando l'app apre qualcosa fuori",
          paragraphs: [
            "L'app esce da sé solo su tua richiesta, in questi casi:",
          ],
          bullets: [
            { text: "«Idee e suggerimenti» e «Segnala un problema» aprono Richieste e segnalazioni (sezione 2). Se il servizio non si raggiunge, propongono un'email all'assistenza precompilata con versione dell'app, piattaforma e data di installazione, e nessun dato sui tuoi turni. Decidi tu se inviarla, e cosa aggiungere." },
            { text: "«Aggiungi un'immagine», in «Segnala un problema», apre il selettore di foto del sistema: l'app riceve solo l'immagine che scegli." },
            { text: "«Condividi l'app» apre il foglio di condivisione con il link alla pagina di AirportShift: la destinazione la scegli tu. La pagina è ospitata su GitHub Pages." },
            { text: "La voce di Balance Life apre la sua pagina sull'App Store." },
            { text: "Il contratto di licenza di Apple si apre nel browser." },
            { text: "L'indirizzo di contatto nelle Note legali apre la tua app di posta." },
          ],
        },
        {
          heading: "9. Acquisti",
          paragraphs: [
            "L'app non contiene acquisti. Se in futuro ne avrà, i pagamenti saranno gestiti da Apple o Google: i dati di pagamento non passeranno mai da AirportShift.",
          ],
        },
        {
          heading: "10. Cancellazione",
          paragraphs: [
            "«Cancella tutti i turni salvati» (Impostazioni › Turni) rimuove i turni, comprese le modifiche manuali. Il tuo nome resta: puoi cambiarlo in Impostazioni › I tuoi dati. Disinstallando l'app, quello che AirportShift conserva al proprio interno viene rimosso insieme a essa.",
            "Restano invece i dati che non stanno più dentro l'app:",
          ],
          bullets: [
            { text: "gli eventi già scritti nel calendario: si cancellano dall'app Calendario;" },
            { text: "su iPhone, la copia dei turni e quella dei widget nello spazio condiviso con Balance Life e Conti, finché sul dispositivo c'è anche una delle due;" },
            { text: "i turni che hai condiviso con un collega, sul suo telefono: se la condivisione era temporanea, scadono da soli dopo 36 ore." },
          ],
        },
        {
          paragraphs: [
            "Non essendoci copie remote dei turni, non c'è nient'altro da cancellare altrove. Fanno eccezione le richieste e i commenti che hai inviato, che si cancellano come spiegato nella sezione 2, e l'indirizzo per le notifiche, che il server cancella quando le spegni in Impostazioni › Notifiche.",
          ],
        },
        {
          heading: "11. I tuoi diritti",
          paragraphs: [
            "Poiché i dati dei turni non lasciano il dispositivo, non li tratto io: accesso, correzione e cancellazione li eserciti direttamente dentro l'app. Delle richieste e dei commenti inviati sono io il titolare: puoi cancellarli dall'app, oppure scrivermi per vederli, correggerli o cancellarli. Non sapendo chi li ha scritti, per trovarli mi servono il titolo o il testo. Se mi scrivi, tratterò il tuo indirizzo email e quello che mi racconti per il solo tempo necessario a risponderti. Puoi rivolgerti al Garante per la protezione dei dati personali se ritieni che qualcosa non vada.",
          ],
        },
        {
          heading: "12. Modifiche",
          paragraphs: [
            "Se il comportamento dell'app cambierà, questa informativa cambierà con esso, e la data qui sotto lo dirà.",
            "Ultimo aggiornamento: 2 dicembre 2026.",
          ],
        },
      ],
      contact: {
        heading: "Contatti",
        text: "Per qualsiasi domanda su questa informativa:",
        email: 'ammapp.help@gmail.com',
      },
    },
    en: {
      title: "Privacy Policy — AirportShift",
      lastUpdated: "Last updated: December 2, 2026",
      intro:
        "This document is available in Italian and English only. In case of any discrepancy, the Italian version prevails.\n\nAirportShift reads your shift roster PDF and shows your shifts in a calendar. It works on your device. The only exception is Requests and reports, the page where you suggest ideas and report problems. This policy explains which data it handles and, above all, where that data stays.",
      sections: [
        {
          heading: "1. Your data stays on the device",
          paragraphs: [
            "Your first and last name, your imported and manually edited shifts, the colors and preferences you choose, the shifts colleagues share with you, the app version and the date you first opened it are stored inside the app, on the device. That data is not sent to me or to anyone else, except as described in section 2. The app connects to a server only if you use Requests and reports, and sends only what you write or attach there, plus the phone details listed in section 2 when you report a problem and, if you turn on notifications, the address to receive them.",
            "There is no account, no sign-up, and no analytics or advertising tracking. The app does not profile you and does not create identifiers to follow you across apps or websites.",
            "If device backup is on (iCloud or Google), the app's data is included in that backup along with the rest of the phone. It is handled by the operating system under Apple's or Google's terms, not by AirportShift.",
          ],
        },
        {
          heading: "2. Requests and reports",
          paragraphs: [
            "From the menu at the top of Settings (\"Ideas and suggestions\", \"Report a problem\") you can suggest ideas, report problems, and vote on and comment on other people's requests. It is the only part of the app that uses a server, and it sends nothing about your shifts. It connects when you use those pages; when you open Settings, if you have already used them, to check whether one of your requests has a new reply (the dot on the menu); at launch only if you turned on notifications and their address has changed. Never in the background. With notifications on, the app also asks Expo's notification service for the address at every launch and when you change language (see \"Notifications\" below).",
            "What is sent, and only when you do it:",
          ],
          bullets: [
            { text: "for ideas: the nickname you choose, the title and text, your comments;" },
            { text: "for problems: the description, the phone model, the operating system version and the app version (shown to you before sending) and, if you add one, an image chosen from your gallery. The app shrinks and re-encodes it before sending, so it loses the photo's hidden data, such as location. The system picker chooses the image: the app receives only the one you tap, not the rest of your gallery;" },
            { text: "the votes and reports you make. A vote also carries the nickname you have already used for ideas or comments, if you have one: it is used only to write the notification to the person who suggested the idea and is not stored;" },
            { text: "if you turn on notifications: the phone's notification address, the app language and which groups of notifications you want to receive;" },
            { text: "a random code that the server assigns to the phone on your first action, to recognise your requests and votes without an account. It travels to the server only together with your actions; on the phone it stays inside the app and never goes into anything you share (colleague QR, Balance Life, widgets, watch). The server keeps only a transformed version of it (a hash), from which the code cannot be recovered." },
          ],
        },
        {
          paragraphs: [
            "What is private: only you and I (and the phones I use to reply) see problem reports. No other user sees them or knows they exist. Only I see the phone model, system and image: they are not shown to you again in the report. A screenshot may contain your data: check what it shows before attaching it.",
            "What is public: ideas and their comments are visible to all users of the app, with the nickname and an anonymous tag derived from the phone's code, which lets people hide everything an author writes. Other users see votes only as a total. The person who suggested the idea, if they turned on notifications, receives the nickname of the first voters (\"Anna voted for your idea\", or \"Someone\" if the voter has no nickname), then only milestones (\"Your idea has reached 10 votes\").",
            "Do not write personal data — first and last name, email, phone number, addresses — in the nickname or in the texts: everything you send as an idea or comment becomes public. The service itself rejects emails, phone numbers and links.",
            "Moderation: an automatic filter rejects offensive words. Anyone can report content, which is hidden after a few reports until I check it. I can hide or delete requests and comments, change their status and reply: publicly to ideas, and to problems only to whoever reported them.",
            "IP address: like any internet connection, every request carries the phone's IP address. The server does not store it: it uses it only to limit how many actions can be taken in a day from the same network, against abuse. Instead it keeps a value calculated from the address together with the date and a secret key, so the same address gives a different value every day; with IPv6 the calculation uses the network, not the exact address. These counters are deleted the next day, and the database's automatic backups keep them for at most 7 more days. Someone with the key could in theory work back to an IPv4 address by trying them all: the key is kept on the server and is used for nothing else.",
            "Retention: you can delete your ideas at any time, together with their comments and votes, from \"Mine\", your comments with a long press, and your problem reports by swiping the row in \"Report a problem\". A problem's image is deleted as soon as I close it. Closed requests — done, declined or duplicates — are deleted automatically 12 months after closing. If you uninstall the app the phone's code is lost and you can no longer delete them from there: write to me saying which ones and I will do it.",
            "The server is a service of Cloudflare, Inc. (United States), which runs it on my behalf as data processor. The database is in Europe, but Cloudflare may also process data outside the European Union, with the safeguards required by the GDPR set out in its data processing agreement.",
            "Notifications: they are optional and you turn them on from Settings › Notifications or after your first submission. They tell you when one of your requests changes status or receives a reply, a comment or votes, and when an idea you voted for goes in progress or is done. The server keeps the notification address linked to the phone's code and deletes it when you turn notifications off or when the notification service no longer recognises it. It delivers them through Expo's notification service (650 Industries, Inc., United States) and Apple's notification service on iPhone or Google's Firebase Cloud Messaging on Android. To get the address, when you turn them on, at every launch and when you change language, the app sends directly to Expo the code Apple or Google assigns to the phone for notifications, a random identifier of the app installation and the app's name; no data about your shifts. The notification text passes through these services and may contain the request title, the nickname of whoever comments or votes, the comment text and the developer's reply, including the one to a private problem report.",
            "Legal basis: your choice to use this feature; for the IP address, the legitimate interest in preventing abuse.",
          ],
        },
        {
          heading: "3. The roster PDF",
          paragraphs: [
            "The app reads a PDF only when you pick it, or when you open it in AirportShift from another app. It analyzes the file on the device, with a library built into the app: the file is not sent anywhere and no connection is needed.",
            "The name you enter is used to find your row in the PDF. From the PDF the app keeps only that row, that is, your shifts. The names of the other employees are used only to show you the list to pick yours from, if the app cannot find you on its own, and they are not saved. The file itself is not copied.",
          ],
        },
        {
          heading: "4. Calendar",
          paragraphs: [
            "Calendar sync is optional. If you turn it on, the app asks for permission to access your calendar and writes one event per day, with the shift, its hours and its code. It writes them to the calendar you choose, or to a dedicated one, \"Turni aeroporto\", that it creates on the device.",
            "If that calendar is linked to an account (iCloud, Google or another), its provider syncs the events across your devices: from then on, the provider's privacy policy applies.",
            "The app reads calendar events only to recognize the ones it created, so it can update them without ever touching the others.",
          ],
        },
        {
          heading: "5. Camera",
          paragraphs: [
            "The app uses the camera only while you frame a colleague's QR code. The images are analyzed on the spot to read the code: no photo is taken or saved.",
          ],
        },
        {
          heading: "6. Sharing with colleagues",
          paragraphs: [
            "The QR code you show a colleague contains your name and the shifts of the month on screen, including the days you marked as busy — without the reason, which the app does not know. It goes through no server: it travels from your screen to the other phone's camera.",
            "Whoever scans it keeps those shifts on their device for 36 hours, or until they remove them if you chose to share permanently. Likewise, the shifts you receive from a colleague stay only on yours.",
          ],
        },
        {
          heading: "7. Balance Life, widgets and smartwatches",
          paragraphs: [
            "On iPhone, AirportShift keeps a copy of your shifts — without your name — in an area of the device shared with Balance Life, the developer's other app, so that Balance Life can read them if you install it. Conti, another app by the same developer, reads them from the same area to work out your hours, if you install it. You can turn sharing off in Settings › Shifts and choose whether to delete the copy: this applies to both apps. On Android, shifts go to Balance Life only if you press the dedicated button.",
            "The Home Screen widgets show your shifts and statistics: to do so, the app writes a copy of them, without your name, to a file that stays on the device (on iPhone, in the same shared area).",
            "If you have an Apple Watch paired to your iPhone, the app sends it a reduced version of the same data — the next 7 days, this month's hours, the time-of-day breakdown — over the direct connection between the two devices (WatchConnectivity). This copy also stays on your devices: it never goes through any server.",
            "If you have a Wear OS watch paired to your Android phone, the app sends it the same reduced version through Google Play services for wearables (Data Layer). It normally travels directly between phone and watch; when the two are not directly connected (for example, the watch is on Wi-Fi only), Google may deliver it through its own servers, end-to-end encrypted. The AirportShift server never receives this data: it serves only Requests and reports.",
            "If you turn on notifications or the shift Live Activity (Settings › Notifications & Live Activity, all off by default), the app schedules reminders with your shift times on the phone and shows the current shift on the Lock Screen and, if you have one, on Apple Watch. These are local notifications: created and delivered by the phone's system, with no server involved.",
            "Once in Balance Life, your shifts are covered by Balance Life's privacy policy.",
          ],
        },
        {
          heading: "8. When the app opens something outside",
          paragraphs: [
            "The app leaves itself only at your request, in these cases:",
          ],
          bullets: [
            { text: "\"Ideas and suggestions\" and \"Report a problem\" open Requests and reports (section 2). If the service cannot be reached, they offer a pre-filled email to support with the app version, platform and install date, and nothing about your shifts. You decide whether to send it and what to add." },
            { text: "\"Add an image\", in \"Report a problem\", opens the system photo picker: the app receives only the image you choose." },
            { text: "\"Share the app\" opens the share sheet with a link to the AirportShift page: you choose where it goes. The page is hosted on GitHub Pages." },
            { text: "The Balance Life entry opens its App Store page." },
            { text: "Apple's license agreement opens in the browser." },
            { text: "The contact address in the Legal notices opens your mail app." },
          ],
        },
        {
          heading: "9. Purchases",
          paragraphs: [
            "The app contains no purchases. If it ever does, payments will be handled by Apple or Google: payment details will never pass through AirportShift.",
          ],
        },
        {
          heading: "10. Deletion",
          paragraphs: [
            "\"Delete all saved shifts\" (Settings › Shifts) removes your shifts, including manual edits. Your name stays: you can change it in Settings › Your data. Uninstalling the app removes everything AirportShift keeps inside itself.",
            "What no longer lives inside the app stays, instead:",
          ],
          bullets: [
            { text: "events already written to the calendar: delete them from the Calendar app;" },
            { text: "on iPhone, the copy of your shifts and the widgets' copy in the area shared with Balance Life and Conti, as long as either of them is also on the device;" },
            { text: "the shifts you shared with a colleague, on their phone: if the sharing was temporary, they expire on their own after 36 hours." },
          ],
        },
        {
          paragraphs: [
            "Since there are no remote copies of your shifts, there is nothing else to delete anywhere else. The exceptions are the requests and comments you sent, which are deleted as explained in section 2, and the notification address, which the server deletes when you turn notifications off in Settings › Notifications.",
          ],
        },
        {
          heading: "11. Your rights",
          paragraphs: [
            "Because your shift data never leaves the device, I do not process it: you exercise access, correction and deletion directly in the app. I am the controller of the requests and comments you sent: you can delete them in the app, or write to me to see, correct or delete them. Since I do not know who wrote them, I need the title or the text to find them. If you write to me, I will process your email address and what you tell me only for as long as needed to reply. You can contact the Italian Data Protection Authority (Garante per la protezione dei dati personali) if you believe something is wrong.",
          ],
        },
        {
          heading: "12. Changes",
          paragraphs: [
            "If the app's behavior changes, this policy will change with it, and the date below will say so.",
            "Last updated: December 2, 2026.",
          ],
        },
      ],
      contact: {
        heading: "Contact",
        text: "For any questions about this policy:",
        email: 'ammapp.help@gmail.com',
      },
    },
  },
}

const balancelife: AppPrivacy = {
  appName: 'Balance Life',
  packageId: 'com.aleblaks.balancelife',
  docs: {
    it: {
      title: "Informativa sulla Privacy — Balance Life",
      lastUpdated: "Ultimo aggiornamento: 2 dicembre 2026",
      intro:
        "Balance Life è un diario di attività che funziona sul tuo dispositivo. L'unica eccezione è Richieste e segnalazioni, la pagina da cui proponi novità e segnali problemi. Questa informativa spiega quali dati tratta l'app e, soprattutto, dove restano.",
      sections: [
        {
          heading: "1. I dati restano sul dispositivo",
          paragraphs: [
            "Tutto quello che inserisci — attività, orari, note, libri, serie, film, giochi, podcast, esercizi, turni di lavoro, obiettivi, promemoria, veicoli, animali, il tuo nome — è salvato in un database locale dentro l'app. Quei dati non vengono trasmessi a me né a nessun altro. L'app si collega a un server solo per Richieste e segnalazioni, e invia soltanto ciò che serve a quella funzione: quello che scrivi lì e, se attivi le notifiche, l'indirizzo per riceverle (sezione 2).",
            "Non c'è un account, non serve registrarsi, non c'è alcuna analitica o tracciamento pubblicitario. L'app non profila e non crea identificatori per seguirti fra applicazioni o siti.",
            "Se hai un Apple Watch abbinato con l'app Balance Life installata, l'iPhone gli invia un riepilogo della giornata, della settimana, dei promemoria e della sessione in corso, e l'orologio rimanda all'iPhone i comandi che dai da lì (avvia, pausa, termina, segna fatto). Lo scambio avviene direttamente fra i tuoi due dispositivi con il collegamento di sistema di Apple (WatchConnectivity), senza passare da un server di Balance Life.",
            "Su iPhone, Balance Life tiene una copia delle tue sessioni di lavoro — solo giorno, nome del lavoro e durata, senza note né luoghi — in uno spazio del dispositivo condiviso con Conti, un'altra app dello stesso sviluppatore, così che Conti possa calcolare quanto hai guadagnato se la installi. La copia non lascia il dispositivo; se Conti non è installata resta lì senza che nessuno la legga.",
            "Se hai attivo il backup del dispositivo (iCloud o Google), la copia dell'app rientra in quel backup insieme al resto del telefono. È gestito dal sistema operativo secondo le condizioni di Apple o Google, non da Balance Life.",
          ],
        },
        {
          heading: "2. Richieste e segnalazioni",
          paragraphs: [
            "Da Impostazioni (il pulsante a forma di insetto) puoi proporre novità, segnalare problemi, votare e commentare le richieste degli altri. È l'unica parte dell'app che usa un server, e non invia niente del tuo diario. Si collega quando usi quelle pagine e, se le hai già usate, quando apri Impostazioni, per sapere se c'è una risposta nuova alle tue richieste. Se attivi le notifiche, all'apertura dell'app controlla anche che l'indirizzo per le notifiche non sia cambiato, e solo in quel caso lo aggiorna sul server. Mai in background.",
            "Cosa si invia, e solo quando lo fai tu:",
          ],
          bullets: [
            { text: "per le idee: il nickname che scegli, il titolo e il testo, i tuoi commenti;" },
            { text: "per i problemi: la descrizione, il modello del telefono, la versione del sistema operativo e la versione dell'app (te li mostro prima dell'invio) e, se la aggiungi, un'immagine scelta dalla galleria. L'app la rimpicciolisce e la ricodifica prima di inviarla, così perde i dati nascosti della foto, come la posizione;" },
            { text: "i voti e le segnalazioni che fai. Insieme al voto parte il tuo nickname, che serve solo a scrivere la notifica a chi ha proposto l'idea e non viene salvato;" },
            { text: "se attivi le notifiche: l'indirizzo per le notifiche del telefono e quali avvisi vuoi ricevere;" },
            { text: "un codice casuale che il server assegna al telefono alla prima azione, per riconoscere le tue richieste e i tuoi voti senza un account. Sul telefono resta dentro l'app e non entra nei file di esportazione; sul server se ne conserva solo una versione trasformata (hash), da cui non si risale al codice." },
          ],
        },
        {
          paragraphs: [
            "Cosa è privato: le segnalazioni di problemi le vediamo solo tu e io (e i telefoni che uso per rispondere). Nessun altro utente le vede, né sa che esistono. Modello del telefono, sistema e immagine li vedo solo io: a te nella scheda non vengono mostrati di nuovo. Uno screenshot può contenere i tuoi dati: guarda cosa mostra prima di allegarlo.",
            "Cosa è pubblico: le idee e i loro commenti sono visibili a tutti gli utenti dell'app, con il nickname e una sigla anonima ricavata dal codice del telefono, che serve a chi vuole nascondere tutto ciò che scrive un autore. I voti si vedono come totale. Chi ha proposto un'idea, se ha le notifiche attive, riceve il nickname di chi l'ha votata per i primi voti (poi solo i traguardi: 5, 10, 25 voti…); il server non lo conserva.",
            "Notifiche: sono facoltative e si attivano solo se lo scegli (dopo il primo invio o da Impostazioni → Notifiche). Avvisano quando cambia lo stato di una tua richiesta, quando lo sviluppatore risponde, quando qualcuno commenta o vota una tua idea e quando un'idea che hai votato va in lavorazione o viene realizzata. Per mandarle il server conserva l'indirizzo per le notifiche del telefono, legato al codice del telefono; lo cancella quando le spegni o quando il telefono non lo riconosce più. Le notifiche passano dal servizio di Expo (650 Industries, Inc., Stati Uniti), che le consegna tramite il servizio di notifiche di Apple su iPhone e Firebase Cloud Messaging di Google su Android: il loro testo contiene il titolo della richiesta, il nickname di chi ha votato o commentato, il testo del commento e la risposta dello sviluppatore (anche quella a una segnalazione privata).",
            "Non scrivere dati personali — nome e cognome, email, numero di telefono, indirizzi — né nel nickname né nei testi: tutto quello che invii come idea o commento diventa pubblico. Il servizio respinge da sé email, numeri di telefono e collegamenti.",
            "Moderazione: un filtro automatico respinge le parole offensive. Chiunque può segnalare un contenuto, che dopo poche segnalazioni viene nascosto finché non lo controllo. Io posso nascondere o cancellare richieste e commenti, cambiarne lo stato e rispondere pubblicamente.",
            "Indirizzo IP: come ogni collegamento a internet, ogni richiesta porta con sé l'indirizzo IP del telefono. Il server non lo salva: lo usa solo per limitare quante azioni si possono fare in un giorno dalla stessa rete, contro gli abusi. Conserva invece un valore calcolato dall'indirizzo insieme alla data e a una chiave segreta, così lo stesso indirizzo dà un valore diverso ogni giorno; con IPv6 il calcolo usa la rete, non l'indirizzo esatto. Questi contatori si cancellano il giorno dopo, e le copie di sicurezza automatiche del database li tengono al massimo altri 7 giorni. Chi avesse la chiave potrebbe in teoria risalire a un indirizzo IPv4 provandoli tutti: la chiave è custodita sul server e non serve ad altro.",
            "Conservazione: puoi cancellare quando vuoi le tue idee, insieme ai loro commenti e voti, dalla scheda «Le mie», i tuoi commenti con una pressione lunga e le tue segnalazioni di problemi scorrendo la riga in «Segnala un problema». L'immagine di un problema si cancella appena lo chiudo. Le richieste chiuse — fatte, rifiutate o doppioni — si cancellano da sole 12 mesi dopo la chiusura. Se disinstalli l'app il codice del telefono va perso e da lì non puoi più cancellarle: scrivimi indicando quali sono e lo faccio io.",
            "Il server è un servizio di Cloudflare, Inc. (Stati Uniti), che lo gestisce per mio conto come responsabile del trattamento. Il database è in Europa, ma Cloudflare può trattare i dati anche fuori dall'Unione europea, con le garanzie previste dal Regolamento europeo indicate nel suo accordo sul trattamento dei dati.",
            "Base giuridica: la tua scelta di usare questa funzione; per l'indirizzo IP, il legittimo interesse a evitare abusi.",
          ],
        },
        {
          heading: "3. Posizione",
          paragraphs: [
            "L'app chiede la posizione solo quando tocchi «Salva parcheggio», e solo mentre la stai usando. Le coordinate servono a ricordarti dove hai lasciato il veicolo: restano sul dispositivo e si cancellano quando rimuovi il parcheggio. Non c'è alcun tracciamento continuo, né in background.",
            "La scheda del parcheggio mostra una mappina attorno al punto salvato: per disegnarla il dispositivo scarica le mattonelle della mappa dal fornitore di sistema (Apple su iPhone, Google su Android), che riceve quindi la zona da mostrare. Lo stesso vale se tocchi «Apri in Mappe»: da lì in poi si applica l'informativa di chi fornisce le mappe.",
          ],
        },
        {
          heading: "4. Notifiche",
          paragraphs: [
            "I promemoria e gli avvisi di fine sessione sono notifiche locali, programmate dal dispositivo. Il loro contenuto non passa da alcun server. Le sole notifiche push sono quelle di Richieste e segnalazioni, descritte nella sezione 2.",
          ],
        },
        {
          heading: "5. Export, import e condivisione",
          paragraphs: [
            "L'esportazione crea un file sul tuo dispositivo. Se poi lo condividi — un'email, un servizio cloud, un altro telefono — la destinazione la scegli tu, e da lì in poi quei dati seguono le regole del servizio che hai scelto. L'importazione legge un file che indichi tu e non manda niente all'esterno.",
          ],
        },
        {
          heading: "6. Quando l'app apre qualcosa fuori",
          paragraphs: [
            "L'app esce da sé solo su tua richiesta, in questi casi:",
          ],
          bullets: [
            { text: "«Aiuto e idee» e «Segnala un problema» aprono Richieste e segnalazioni (sezione 2). Se il servizio non si raggiunge, propongono un'email all'assistenza precompilata con versione dell'app, piattaforma e data di installazione, e nessun dato che riguarda le tue attività. Decidi tu se inviarla, e cosa aggiungere." },
            { text: "I crediti dell'icona aprono il sito di Flaticon nel browser." },
            { text: "Un allegato o un indirizzo che hai messo in un promemoria apre l'app corrispondente." },
          ],
        },
        {
          heading: "7. Acquisti",
          paragraphs: [
            "L'app non contiene acquisti. Se in futuro ne avrà, i pagamenti saranno gestiti da Apple o Google: i dati di pagamento non passeranno mai da Balance Life.",
          ],
        },
        {
          heading: "8. Cancellazione",
          paragraphs: [
            "Puoi eliminare attività e contenuti dall'app (Impostazioni → Gestione dei dati, e il Cestino per il recupero). Disinstallando l'app il database locale viene rimosso dal dispositivo insieme a essa. Non essendoci copie remote del diario, non c'è nient'altro da cancellare altrove. Fanno eccezione le richieste e i commenti che hai inviato: si cancellano come spiegato nella sezione 2.",
          ],
        },
        {
          heading: "9. I tuoi diritti",
          paragraphs: [
            "Poiché i dati del diario non lasciano il dispositivo, non li tratto io: accesso, correzione, esportazione e cancellazione li eserciti direttamente dentro l'app. Delle richieste e dei commenti inviati sono io il titolare: puoi cancellarli dall'app, oppure scrivermi per vederli, correggerli o cancellarli. Non sapendo chi li ha scritti, per trovarli mi servono il titolo o il testo. Se mi scrivi, tratterò il tuo indirizzo email e quello che mi racconti per il solo tempo necessario a risponderti. Puoi rivolgerti al Garante per la protezione dei dati personali se ritieni che qualcosa non vada.",
          ],
        },
        {
          heading: "10. Modifiche",
          paragraphs: [
            "Se il comportamento dell'app cambierà, questa informativa cambierà con esso, e la data qui sotto lo dirà.",
            "Ultimo aggiornamento: 2 dicembre 2026.",
          ],
        },
      ],
      contact: {
        heading: "Contatti",
        text: "Per qualsiasi domanda su questa informativa:",
        email: 'ammapp.help@gmail.com',
      },
    },
    en: {
      title: "Privacy Policy — Balance Life",
      lastUpdated: "Last updated: December 2, 2026",
      intro:
        "Balance Life is an activity diary that works on your device. The only exception is Requests and reports, the page where you suggest new features and report problems. This policy explains which data the app handles and, above all, where that data stays.",
      sections: [
        {
          heading: "1. Your data stays on the device",
          paragraphs: [
            "Everything you enter — activities, schedules, notes, books, TV shows, films, games, podcasts, exercises, work shifts, goals, reminders, vehicles, pets, your name — is saved in a local database inside the app. That data is not sent to me or to anyone else. The app connects to a server only for Requests and reports, and sends only what that feature needs: what you write there and, if you turn on notifications, the address to receive them (section 2).",
            "There is no account, no sign-up, and no analytics or advertising tracking. The app does not profile you and does not create identifiers to follow you across apps or websites.",
            "If you have a paired Apple Watch with the Balance Life app installed, the iPhone sends it a summary of the day, the week, the reminders and the current session, and the watch sends back to the iPhone the commands you give from there (start, pause, stop, mark as done). The exchange happens directly between your two devices over Apple's system connection (WatchConnectivity), without going through any Balance Life server.",
            "On iPhone, Balance Life keeps a copy of your work sessions — only day, job name and duration, with no notes or places — in an area of the device shared with Conti, another app by the same developer, so that Conti can work out how much you have earned if you install it. The copy does not leave the device; if Conti is not installed it stays there and nobody reads it.",
            "If device backup is on (iCloud or Google), the app's copy is included in that backup along with the rest of the phone. It is handled by the operating system under Apple's or Google's terms, not by Balance Life.",
          ],
        },
        {
          heading: "2. Requests and reports",
          paragraphs: [
            "From Settings (the bug-shaped button) you can suggest new features, report problems, and vote on and comment on other people's requests. It is the only part of the app that uses a server, and it sends nothing from your diary. It connects when you use those pages and, if you have already used them, when you open Settings, to check whether there is a new reply to your requests. If you turn on notifications, when the app opens it also checks that the notification address has not changed, and only in that case updates it on the server. Never in the background.",
            "What is sent, and only when you do it:",
          ],
          bullets: [
            { text: "for ideas: the nickname you choose, the title and text, your comments;" },
            { text: "for problems: the description, the phone model, the operating system version and the app version (shown to you before sending) and, if you add one, an image chosen from your gallery. The app shrinks and re-encodes it before sending, so it loses the photo's hidden data, such as location;" },
            { text: "the votes and reports you make. A vote also carries your nickname, which is used only to write the notification to the person who suggested the idea and is not stored;" },
            { text: "if you turn on notifications: the phone's notification address and which alerts you want to receive;" },
            { text: "a random code that the server assigns to the phone on your first action, to recognise your requests and votes without an account. On the phone it stays inside the app and is not included in export files; the server keeps only a transformed version of it (a hash), from which the code cannot be recovered." },
          ],
        },
        {
          paragraphs: [
            "What is private: only you and I (and the phones I use to reply) see problem reports. No other user sees them or knows they exist. Only I see the phone model, system and image: they are not shown to you again in the report. A screenshot may contain your data: check what it shows before attaching it.",
            "What is public: ideas and their comments are visible to all users of the app, with the nickname and an anonymous tag derived from the phone's code, which lets people hide everything an author writes. Votes are shown as a total. The person who suggested an idea, if they have notifications on, receives the nickname of whoever voted for it for the first votes (then only milestones: 5, 10, 25 votes…); the server does not keep it.",
            "Notifications: they are optional and are turned on only if you choose to (after your first submission or from Settings → Notifications). They tell you when one of your requests changes status, when the developer replies, when someone comments on or votes for one of your ideas, and when an idea you voted for goes in progress or is done. To send them, the server keeps the phone's notification address, linked to the phone's code; it deletes it when you turn them off or when the phone no longer recognises it. Notifications go through the Expo service (650 Industries, Inc., United States), which delivers them through Apple's notification service on iPhone and Google's Firebase Cloud Messaging on Android: their text contains the request title, the nickname of whoever voted or commented, the comment text and the developer's reply (including the one to a private report).",
            "Do not write personal data — first and last name, email, phone number, addresses — in the nickname or in the texts: everything you send as an idea or comment becomes public. The service itself rejects emails, phone numbers and links.",
            "Moderation: an automatic filter rejects offensive words. Anyone can report content, which is hidden after a few reports until I check it. I can hide or delete requests and comments, change their status and reply publicly.",
            "IP address: like any internet connection, every request carries the phone's IP address. The server does not store it: it uses it only to limit how many actions can be taken in a day from the same network, against abuse. Instead it keeps a value calculated from the address together with the date and a secret key, so the same address gives a different value every day; with IPv6 the calculation uses the network, not the exact address. These counters are deleted the next day, and the database's automatic backups keep them for at most 7 more days. Someone with the key could in theory work back to an IPv4 address by trying them all: the key is kept on the server and is used for nothing else.",
            "Retention: you can delete your ideas at any time, together with their comments and votes, from the \"Mine\" tab, your comments with a long press, and your problem reports by swiping the row in \"Report a problem\". A problem's image is deleted as soon as I close it. Closed requests — done, declined or duplicates — are deleted automatically 12 months after closing. If you uninstall the app the phone's code is lost and you can no longer delete them from there: write to me saying which ones and I will do it.",
            "The server is a service of Cloudflare, Inc. (United States), which runs it on my behalf as data processor. The database is in Europe, but Cloudflare may also process data outside the European Union, with the safeguards required by the GDPR set out in its data processing agreement.",
            "Legal basis: your choice to use this feature; for the IP address, the legitimate interest in preventing abuse.",
          ],
        },
        {
          heading: "3. Location",
          paragraphs: [
            "The app asks for your location only when you tap \"Save parking\", and only while you are using it. The coordinates are used to remember where you left your vehicle: they stay on the device and are deleted when you remove the parking spot. There is no continuous tracking, and none in the background.",
            "The parking card shows a small map around the saved point: to draw it, the device downloads the map tiles from the system provider (Apple on iPhone, Google on Android), which therefore receives the area to be shown. The same applies if you tap \"Open in Maps\": from then on the privacy policy of the map provider applies.",
          ],
        },
        {
          heading: "4. Notifications",
          paragraphs: [
            "Reminders and end-of-session alerts are local notifications, scheduled by the device. Their content does not go through any server. The only push notifications are those of Requests and reports, described in section 2.",
          ],
        },
        {
          heading: "5. Export, import and sharing",
          paragraphs: [
            "Exporting creates a file on your device. If you then share it — an email, a cloud service, another phone — you choose the destination, and from then on that data follows the rules of the service you chose. Importing reads a file you pick and sends nothing outside.",
          ],
        },
        {
          heading: "6. When the app opens something outside",
          paragraphs: [
            "The app leaves itself only at your request, in these cases:",
          ],
          bullets: [
            { text: "\"Help and ideas\" and \"Report a problem\" open Requests and reports (section 2). If the service cannot be reached, they offer a pre-filled email to support with the app version, platform and install date, and nothing about your activities. You decide whether to send it and what to add." },
            { text: "The icon credits open the Flaticon website in the browser." },
            { text: "An attachment or an address you put in a reminder opens the corresponding app." },
          ],
        },
        {
          heading: "7. Purchases",
          paragraphs: [
            "The app contains no purchases. If it ever does, payments will be handled by Apple or Google: payment details will never pass through Balance Life.",
          ],
        },
        {
          heading: "8. Deletion",
          paragraphs: [
            "You can delete activities and content in the app (Settings → Data management, and the Bin for recovery). Uninstalling the app removes the local database from the device along with it. Since there are no remote copies of the diary, there is nothing else to delete anywhere else. The exceptions are the requests and comments you sent: they are deleted as explained in section 2.",
          ],
        },
        {
          heading: "9. Your rights",
          paragraphs: [
            "Because your diary data never leaves the device, I do not process it: you exercise access, correction, export and deletion directly in the app. I am the controller of the requests and comments you sent: you can delete them in the app, or write to me to see, correct or delete them. Since I do not know who wrote them, I need the title or the text to find them. If you write to me, I will process your email address and what you tell me only for as long as needed to reply. You can contact the Italian Data Protection Authority (Garante per la protezione dei dati personali) if you believe something is wrong.",
          ],
        },
        {
          heading: "10. Changes",
          paragraphs: [
            "If the app's behavior changes, this policy will change with it, and the date below will say so.",
            "Last updated: December 2, 2026.",
          ],
        },
      ],
      contact: {
        heading: "Contact",
        text: "For any questions about this policy:",
        email: 'ammapp.help@gmail.com',
      },
    },
  },
}

const resoconto: AppPrivacy = {
  appName: 'Resoconto',
  packageId: 'com.aleblaks.Resoconto',
  docs: {
    it: {
      title: 'Informativa sulla Privacy — Resoconto',
      lastUpdated: 'Ultimo aggiornamento: 3 luglio 2026',
      intro:
        "Resoconto è un'app per tenere il conto di cassa, POS, fornitori ed esterni. La tua privacy è una priorità: l'app funziona interamente sul tuo dispositivo e non raccoglie alcun dato personale.",
      sections: [
        {
          heading: 'Nessuna raccolta dati',
          paragraphs: [
            "Resoconto non raccoglie, non invia e non condivide alcun dato personale. Non ci sono server: l'app non effettua alcuna connessione di rete per trasmettere i tuoi dati. Non utilizziamo strumenti di analisi, tracciamento, pubblicità o segnalazione errori di terze parti.",
          ],
        },
        {
          heading: 'Dove restano i tuoi dati',
          paragraphs: [
            'Entrate, uscite, cassaforte e i resoconti delle giornate (comprese quelle in modalità esterno) sono salvati esclusivamente in locale, in un database sul tuo telefono. Restano sul dispositivo e non lasciano mai il telefono.',
          ],
        },
        {
          heading: 'Condivisione di un resoconto (QR code)',
          paragraphs: [
            "Puoi condividere un resoconto con un collega generando un QR code: tutti i dati sono contenuti direttamente nel codice, che il collega scansiona o importa da uno screenshot. Non passano attraverso alcun server: il trasferimento avviene interamente fuori rete, da dispositivo a dispositivo (anche via terzi come screenshot su WhatsApp).",
          ],
        },
        {
          heading: 'Permessi',
          bullets: [
            {
              label: 'Fotocamera',
              text: "usata unicamente per scansionare il QR di un resoconto condiviso da un collega. Non vengono salvate o trasmesse foto.",
            },
            {
              label: 'Foto',
              text: 'usato solo per leggere il QR di un resoconto da uno screenshot che scegli tu dalla galleria. Nessuna foto viene caricata o inviata altrove.',
            },
          ],
        },
        {
          heading: 'Nessun account',
          paragraphs: [
            "Non è richiesta alcuna registrazione, nessun account e nessun login per usare l'app.",
          ],
        },
      ],
      contact: {
        heading: 'Contatti',
        text: 'Per qualsiasi domanda su questa informativa:',
        email: 'ammapp.help@gmail.com',
      },
    },
    en: {
      title: 'Privacy Policy — Resoconto',
      lastUpdated: 'Last updated: 3 July 2026',
      intro:
        'Resoconto is an app for tracking cash, POS, suppliers, and off-site work. Your privacy is a priority: the app runs entirely on your device and does not collect any personal data.',
      sections: [
        {
          heading: 'No data collection',
          paragraphs: [
            'Resoconto does not collect, send, or share any personal data. There are no servers: the app makes no network connection to transmit your data. We do not use any third-party analytics, tracking, advertising, or crash-reporting tools.',
          ],
        },
        {
          heading: 'Where your data stays',
          paragraphs: [
            "Income, expenses, your safe balance, and daily reports (including off-site days) are stored only locally, in a database on your phone. They stay on your device and never leave your phone.",
          ],
        },
        {
          heading: 'Sharing a report (QR code)',
          paragraphs: [
            'You can share a report with a colleague by generating a QR code: all the data is contained directly in the code, which your colleague scans or imports from a screenshot. It never passes through any server: the transfer happens entirely off-network, device-to-device (even via a third-party step like a WhatsApp screenshot).',
          ],
        },
        {
          heading: 'Permissions',
          bullets: [
            {
              label: 'Camera',
              text: "used solely to scan a report's QR code shared by a colleague. No photos are saved or transmitted.",
            },
            {
              label: 'Photos',
              text: "used solely to read a report's QR code from a screenshot you choose from your gallery. No photo is uploaded or sent anywhere.",
            },
          ],
        },
        {
          heading: 'No account',
          paragraphs: [
            'No registration, account, or login is required to use the app.',
          ],
        },
      ],
      contact: {
        heading: 'Contact',
        text: 'For any questions about this policy:',
        email: 'ammapp.help@gmail.com',
      },
    },
  },
}

export const privacyData: Record<string, AppPrivacy> = {
  airportshift,
  balancelife,
  resoconto,
}

const airportshiftSupport: AppPrivacy = {
  appName: 'AirportShift',
  packageId: 'com.aleblaks.TurniAeroporto',
  docs: {
    it: {
      title: 'Assistenza — AirportShift',
      lastUpdated: 'Ultimo aggiornamento: 3 dicembre 2026',
      intro:
        "Hai bisogno di aiuto con AirportShift? Siamo qui per aiutarti. Scrivici e ti rispondiamo il prima possibile.",
      sections: [
        {
          heading: 'Come contattarci',
          paragraphs: [
            "Il modo più rapido è dall'app: nel menu in alto di Impostazioni trovi «Idee e suggerimenti», per proporre novità e votare quelle degli altri, e «Segnala un problema», che allega da sé il modello del telefono e la versione dell'app. Puoi seguire lo stato della tua richiesta e ricevere le risposte lì.",
            "Se preferisci, o se il servizio non si raggiunge, scrivi all'indirizzo qui sotto con il modello del telefono e una breve descrizione del problema. Cosa viene inviato e dove finisce è spiegato nell'informativa sulla privacy, alla sezione 2.",
          ],
        },
        {
          heading: 'Domande frequenti',
          bullets: [
            {
              label: 'Come importo i turni',
              text: 'Importa il PDF dei turni nell’app: viene letto ed elaborato direttamente sul tuo telefono.',
            },
            {
              label: 'Come condivido i turni con un collega',
              text: 'Genera un QR code dall’app; il collega lo inquadra e importa i turni. I dati passano direttamente da telefono a telefono.',
            },
            {
              label: 'Perché l’app chiede fotocamera e calendario',
              text: 'La fotocamera serve solo a scansionare il QR di un collega; il calendario solo, su tua richiesta, ad aggiungere i turni al calendario del telefono.',
            },
          ],
        },
      ],
      contact: {
        heading: 'Contatti',
        text: 'Scrivici a:',
        email: 'ammapp.help@gmail.com',
      },
    },
    en: {
      title: 'Support — AirportShift',
      lastUpdated: 'Last updated: 3 December 2026',
      intro:
        'Need help with AirportShift? We’re here for you. Get in touch and we’ll reply as soon as possible.',
      sections: [
        {
          heading: 'How to reach us',
          paragraphs: [
            'The quickest way is from the app: in the menu at the top of Settings you will find "Ideas and suggestions", to suggest new features and vote on other people\'s, and "Report a problem", which attaches your phone model and app version on its own. You can follow your request\'s status and receive replies there.',
            'If you prefer, or if the service cannot be reached, write to the address below with your phone model and a short description of the issue. What is sent and where it goes is explained in the privacy policy, section 2.',
          ],
        },
        {
          heading: 'Frequently asked questions',
          bullets: [
            {
              label: 'How do I import my shifts',
              text: 'Import the shift PDF into the app: it is read and processed directly on your phone.',
            },
            {
              label: 'How do I share shifts with a colleague',
              text: 'Generate a QR code in the app; your colleague scans it and imports the shifts. The data travels directly device-to-device.',
            },
            {
              label: 'Why does the app ask for camera and calendar',
              text: "The camera is used only to scan a colleague's QR code; the calendar only, at your request, to add shifts to your phone's calendar.",
            },
          ],
        },
      ],
      contact: {
        heading: 'Contact',
        text: 'Write to us at:',
        email: 'ammapp.help@gmail.com',
      },
    },
  },
}

const balancelifeSupport: AppPrivacy = {
  appName: 'Balance Life',
  packageId: 'com.aleblaks.balancelife',
  docs: {
    it: {
      title: 'Assistenza — Balance Life',
      lastUpdated: 'Ultimo aggiornamento: 3 dicembre 2026',
      intro:
        "Hai bisogno di aiuto con Balance Life? Siamo qui per aiutarti. Scrivici e ti rispondiamo il prima possibile.",
      sections: [
        {
          heading: 'Come contattarci',
          paragraphs: [
            "Il modo più rapido è dall'app: dal pulsante con l'insetto in alto nelle Impostazioni trovi «Aiuto e idee», per proporre novità e votare quelle degli altri, e «Segnala un problema», che allega da sé il modello del telefono e la versione dell'app. Puoi seguire lo stato della tua richiesta e ricevere le risposte lì.",
            "Se preferisci, o se il servizio non si raggiunge, scrivi all'indirizzo qui sotto con il modello del telefono e una breve descrizione del problema. Cosa viene inviato e dove finisce è spiegato nell'informativa sulla privacy, alla sezione 2.",
          ],
        },
        {
          heading: 'Domande frequenti',
          bullets: [
            {
              label: 'Come registro un\'attività',
              text: 'Dalla schermata di tracking scegli una categoria (Lavoro, Lettura, Palestra, Film, Serie TV, Giochi, Podcast, Studio) e avvia il timer live, oppure registra la sessione manualmente a fine attività.',
            },
            {
              label: 'Come imposto i miei obiettivi settimanali',
              text: 'Nella sezione Organizzazione settimanale imposta un target per categoria e giorno (ore minime, episodi, pagine): l\'Agenda intelligente te li trasforma automaticamente in indicazioni pratiche, ad esempio "Leggi pag. 30-60 di Dune oggi".',
            },
            {
              label: 'Cos\'è PerfectDay',
              text: 'È la valutazione giornaliera che confronta ciò che hai fatto con gli obiettivi che ti sei posto, tenendo il conto degli streak (giorni consecutivi in linea con gli obiettivi).',
            },
            {
              label: 'Come funzionano i promemoria di animali e veicoli',
              text: 'Nel Profilo puoi aggiungere i tuoi animali domestici e veicoli con le relative scadenze (bollo, assicurazione, abbonamenti): l\'app ti invia una notifica quando si avvicinano.',
            },
            {
              label: 'Perché l\'app chiede il permesso di notifiche',
              text: 'Le notifiche servono per i promemoria, gli esami, le scadenze di animali/veicoli e per mostrare la Live Activity della sessione in corso sulla schermata di blocco e nella Dynamic Island. Se lo scegli, ti avvisano anche delle risposte alle tue idee e segnalazioni.',
            },
          ],
        },
      ],
      contact: {
        heading: 'Contatti',
        text: 'Scrivici a:',
        email: 'ammapp.help@gmail.com',
      },
    },
    en: {
      title: 'Support — Balance Life',
      lastUpdated: 'Last updated: 3 December 2026',
      intro:
        'Need help with Balance Life? We’re here for you. Get in touch and we’ll reply as soon as possible.',
      sections: [
        {
          heading: 'How to reach us',
          paragraphs: [
            'The quickest way is from the app: from the bug button at the top of Settings you will find "Help and ideas", to suggest new features and vote on other people\'s, and "Report a problem", which attaches your phone model and app version on its own. You can follow your request\'s status and receive replies there.',
            'If you prefer, or if the service cannot be reached, write to the address below with your phone model and a short description of the issue. What is sent and where it goes is explained in the privacy policy, section 2.',
          ],
        },
        {
          heading: 'Frequently asked questions',
          bullets: [
            {
              label: 'How do I log an activity',
              text: 'From the tracking screen pick a category (Work, Reading, Gym, Movies, TV Shows, Games, Podcasts, Study) and start the live timer, or log the session manually after the activity.',
            },
            {
              label: 'How do I set my weekly goals',
              text: 'In the Weekly organization section, set a target per category and day (minimum hours, episodes, pages): the smart Agenda automatically turns them into practical suggestions, e.g. "Read pages 30-60 of Dune today".',
            },
            {
              label: 'What is PerfectDay',
              text: 'It\'s the daily evaluation that compares what you did against the goals you set, keeping track of streaks (consecutive days on target).',
            },
            {
              label: 'How do pet and vehicle reminders work',
              text: 'In your Profile you can add your pets and vehicles along with their deadlines (road tax, insurance, subscriptions): the app notifies you as they approach.',
            },
            {
              label: 'Why does the app ask for the notifications permission',
              text: 'Notifications are used for reminders, exams, pet/vehicle deadlines, and to show the Live Activity for the ongoing session on the lock screen and in the Dynamic Island. If you choose, they also tell you about replies to your ideas and reports.',
            },
          ],
        },
      ],
      contact: {
        heading: 'Contact',
        text: 'Write to us at:',
        email: 'ammapp.help@gmail.com',
      },
    },
  },
}

const resocontoSupport: AppPrivacy = {
  appName: 'Resoconto',
  packageId: 'com.aleblaks.Resoconto',
  docs: {
    it: {
      title: 'Assistenza — Resoconto',
      lastUpdated: 'Ultimo aggiornamento: 3 luglio 2026',
      intro:
        "Hai bisogno di aiuto con Resoconto? Siamo qui per aiutarti. Scrivici e ti rispondiamo il prima possibile.",
      sections: [
        {
          heading: 'Come contattarci',
          paragraphs: [
            "Per assistenza, segnalazione di problemi o suggerimenti, scrivi all'indirizzo qui sotto. Indica il modello del telefono e una breve descrizione del problema: ci aiuta a risponderti più in fretta.",
          ],
        },
        {
          heading: 'Domande frequenti',
          bullets: [
            {
              label: 'Come registro entrate e uscite',
              text: 'Dalla vista a calendario apri la giornata e registra i movimenti di cassa: quello che entra, quello che esce e, se lavori fuori sede, la modalità esterno.',
            },
            {
              label: "Cos'è la cassaforte",
              text: 'È l\'accantonamento da cui vengono sottratte le uscite, così vedi sempre quanto ti resta davvero disponibile.',
            },
            {
              label: 'Come condivido un resoconto con un collega',
              text: "Genera un QR code dall'app: il collega lo inquadra con la fotocamera, oppure lo importa da uno screenshot ricevuto (ad esempio su WhatsApp) tramite \"Leggi un QR\". Il resoconto si apre in sola lettura, senza passare da alcun server.",
            },
            {
              label: 'Perché l\'app chiede fotocamera e foto',
              text: 'La fotocamera serve solo a scansionare il QR di un resoconto condiviso da un collega; l\'accesso alle foto serve solo a leggere lo stesso QR da uno screenshot che scegli tu dalla galleria.',
            },
          ],
        },
      ],
      contact: {
        heading: 'Contatti',
        text: 'Scrivici a:',
        email: 'ammapp.help@gmail.com',
      },
    },
    en: {
      title: 'Support — Resoconto',
      lastUpdated: 'Last updated: 3 July 2026',
      intro:
        'Need help with Resoconto? We’re here for you. Get in touch and we’ll reply as soon as possible.',
      sections: [
        {
          heading: 'How to reach us',
          paragraphs: [
            'For support, bug reports, or suggestions, write to the address below. Please include your phone model and a short description of the issue: it helps us reply faster.',
          ],
        },
        {
          heading: 'Frequently asked questions',
          bullets: [
            {
              label: 'How do I log income and expenses',
              text: 'Open a day from the calendar view and record cash movements: what comes in, what goes out, and, if you worked off-site, the off-site mode.',
            },
            {
              label: 'What is the safe',
              text: "It's the reserve that outgoing amounts are subtracted from, so you always see what's actually available.",
            },
            {
              label: 'How do I share a report with a colleague',
              text: 'Generate a QR code in the app: your colleague scans it with the camera, or imports it from a received screenshot (e.g. on WhatsApp) via "Read a QR". The report opens read-only, without going through any server.',
            },
            {
              label: 'Why does the app ask for camera and photos',
              text: "The camera is used only to scan a report's QR code shared by a colleague; photo access is used only to read that same QR code from a screenshot you choose from your gallery.",
            },
          ],
        },
      ],
      contact: {
        heading: 'Contact',
        text: 'Write to us at:',
        email: 'ammapp.help@gmail.com',
      },
    },
  },
}

export const supportData: Record<string, AppPrivacy> = {
  airportshift: airportshiftSupport,
  balancelife: balancelifeSupport,
  resoconto: resocontoSupport,
}
