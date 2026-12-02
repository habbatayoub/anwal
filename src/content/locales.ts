import { ASSETS } from '../lib/assets';
import type { Locale, SiteContent } from './types';

export const CONTENT: Record<Locale, SiteContent> = {
  fr: {
    locale: 'fr',
    dir: 'ltr',
    brand: 'Anwal de Rome',
    skipToContent: 'Aller au contenu principal',
    meta: {
      title: 'Anwal de Rome | Cuisine italienne et marocaine à Guelmim',
      description:
        'Pizzas, pâtes et gratins, tajines et pastilla, brochettes et poulet grillé : à Guelmim, Anwal de Rome réunit deux cuisines généreuses sous un même toit.',
    },
    hero: {
      h1Line1: 'Rome et le Maroc',
      h1Line2: 'à la même table',
      paragraph:
        'Pizzas, pâtes et gratins, tajines et pastilla, brochettes et poulet grillé : à Guelmim, Anwal de Rome réunit deux cuisines généreuses sous un même toit.',
      cta: 'Voir la carte',
      scrollDownLabel: 'Aller à notre histoire',
      imageAlt:
        'Table conviviale d’Anwal de Rome garnie d’une pizza Margherita au basilic, d’un tajine fumant aux amandes et abricots et de poulet rôti aux herbes',
      badgeRingText: 'Découvrir · Découvrir · ',
    },
    chef: {
      eyebrow: 'Notre histoire',
      h2Line1: 'Deux cuisines,',
      h2Line2: 'une seule table',
      p1: 'À Guelmim, Anwal de Rome rassemble deux traditions culinaires appréciées : la cuisine italienne, avec ses pizzas, ses pâtes et ses gratins, et la cuisine marocaine, avec ses soupes, ses tajines, ses pastillas et son couscous. Ici, on partage les deux sur la même table.',
      p2: 'La carte va de la grillade au fast-food : brochettes et poulet grillé pour les grandes faims, tacos, burgers et sandwichs pour les envies rapides, puis salades, jus frais, mojitos et desserts pour finir en douceur. Chacun y compose son repas, seul, en famille ou entre amis, à son rythme.',
      signature: 'Bon appétit',
      portraitAlt:
        'Cuisinière souriante en tablier vert dressant un bol garni de menthe fraîche devant des tajines en terre cuite et une fenêtre voûtée',
    },
    plates: {
      eyebrow: 'Nos plats phares',
      h2Line1: 'Quatre plats,',
      h2Line2: 'quatre origines',
      dragHint: 'Faites glisser',
      flipHint: "Touchez pour voir l'origine",
      prevLabel: 'Plat précédent',
      nextLabel: 'Plat suivant',
      flipAriaHint: 'Retourner la carte pour voir l’origine du plat',
      items: [
        {
          id: 'margarita',
          image: ASSETS.dish1,
          imageAlt:
            'Pizza Margherita à croûte dorée garnie de sauce tomate, mozzarella fondante et feuilles de basilic frais sur ardoise noire',
          name: 'Pizza Margarita',
          description:
            'Mozzarella fondante, sauce tomate et basilic sur une pâte généreuse : une recette classique de la carte, idéale à partager.',
          regionName: 'Naples, Campanie',
          regionLine: 'Mozzarella, tomate, basilic : un grand classique né à Naples.',
        },
        {
          id: 'bolognaise',
          image: ASSETS.dish2,
          imageAlt:
            'Bol en grès rempli de penne et spaghetti à la sauce bolognaise, fromage râpé et herbes fraîches sur table en bois',
          name: 'Pâtes Bolognaise',
          description:
            "Penne ou spaghetti nappés d'un ragù de viande mijoté longuement, servis bien chauds et parfumés : un classique de la table italienne que l'on partage volontiers.",
          regionName: 'Bologne, Émilie-Romagne',
          regionLine: 'Le ragù mijoté lentement est né à Bologne.',
        },
        {
          id: 'pastilla',
          image: ASSETS.dish3Poster,
          imageAlt:
            'Pastilla marocaine dorée saupoudrée de sucre glace, croisillons de cannelle et amandes effilées grillées sur plat en céramique avec thé à la menthe',
          name: 'Pastilla de poulet',
          description:
            'Une fine pâte croustillante enveloppe un poulet tendre et parfumé, avec une touche sucrée-salée : un grand classique festif de la cuisine marocaine.',
          regionName: 'Fès, Maroc',
          regionLine: 'Feuilletée et sucrée-salée, un classique de la cuisine fassie.',
        },
        {
          id: 'tajine',
          image: ASSETS.dish4,
          imageAlt:
            'Tajine en terre cuite mijoté de boulettes de kefta aux tomates, olives vertes, poivrons, citron confit et coriandre fraîche',
          name: 'Tajine de viande hachée',
          description:
            'De la viande hachée mijotée lentement avec des épices dans le plat en terre cuite qui donne son nom au tajine : un repas simple, chaud et généreux.',
          regionName: 'Maroc',
          regionLine: 'Il porte le nom du plat en terre cuite où il mijote.',
        },
      ],
    },
    menu: {
      eyebrow: 'La carte complète',
      h2Line1: 'La carte',
      h2Line2: "d'Anwal",
      intro: "De Rome au Maroc, toute la carte d'Anwal en un seul endroit.",
      currency: 'DH',
      notePrices: 'Prix en dirhams marocains (DH).',
      allergenNote:
        'Allergènes : veuillez informer notre équipe de toute allergie ou intolérance alimentaire avant de commander. TODO: [Ajouter la liste détaillée des allergènes si requise localement].',
      sweetsBannerEyebrow: 'Pâtisseries & bar à jus',
      sweetsBannerTitle: 'Desserts, crêpes, jus frais et mojitos',
      tabBannerAlts: {
        marocain:
          'Pastilla marocaine dorée garnie de sucre glace, cannelle et amandes effilées grillées sur un plat traditionnel',
        italien:
          'Pizza Margherita garnie de sauce tomate, mozzarella fondante et basilic frais sur ardoise',
        grill:
          'Tajine de boulettes de kefta mijotées aux olives vertes, poivrons, citron confit et coriandre fraîche',
      },
    },
    visit: {
      eyebrow: 'Nous trouver',
      h2Line1: 'À table',
      h2Line2: 'à Guelmim',
      cityLabel: 'Adresse',
      addressValue: 'Guelmim, Maroc',
      streetAddressTodo: 'TODO: [Adresse exacte / Quartier], Guelmim, Maroc',
      coordinatesLabel: '28.9903° N, 10.0642° W',
      reservationLabel: 'Réservations',
      phoneDisplay: '06 36 59 37 15',
      phoneHref: 'tel:+212636593715',
      callAction: 'Appeler pour réserver',
      emailLabel: 'E-mail',
      emailTodo: 'TODO: [contact@email]',
      hoursLabel: 'Service & horaires',
      openingHoursTodo: 'TODO: [Horaires d’ouverture exacts, ex. 12:00 – 23:30]',
      hoursLines: [
        'Cuisine italienne & marocaine',
        'Sur place & à emporter',
        'Service continu midi et soir',
        'Rfissa préparée chaque mercredi',
        'Ouvert toute la semaine',
      ],
      followLabel: 'Suivre',
      instagramHandle: '@anwal_de_rome',
      instagramUrl: 'https://www.instagram.com/anwal_de_rome/',
      facebookLabel: 'Facebook',
      facebookUrl: 'https://www.facebook.com/Anwalderome',
      appleMapsLabel: 'Plans (iPhone)',
      appleMapsUrl: 'https://maps.apple.com/?q=Anwal+de+Rome&ll=28.990287,-10.0642443',
      googleMapsLabel: 'Google Maps',
      googleMapsUrl: 'https://maps.app.goo.gl/a4B4punSW25xHDcV7',
      mapZoomIn: 'Zoomer',
      mapZoomOut: 'Dézoomer',
      mapReset: 'Recentrer la carte',
      mapHint: 'Glisser pour déplacer · molette ou pincement pour zoomer',
      mapLoadTitle: 'Carte interactive (OpenStreetMap)',
      mapLoadNotice:
        'Pour protéger votre vie privée, la carte externe OpenStreetMap ne se charge qu’après votre accord.',
      mapLoadButton: 'Charger la carte',
    },
    overlay: {
      navLabel: 'Navigation',
      openMenuLabel: 'Ouvrir le menu',
      closeMenuLabel: 'Fermer le menu',
      contactLabel: 'Réseaux',
      findUsLabel: 'Nous trouver',
      links: [
        { id: 'menu', href: '#menu', label: 'Carte', caption: 'La carte complète' },
        { id: 'chef', href: '#chef', label: 'Histoire', caption: 'Notre histoire' },
        { id: 'visit', href: '#visit', label: 'Nous trouver', caption: 'Venez nous voir' },
      ],
    },
    footer: {
      copyright: '© 2026 Anwal de Rome',
      legalNameTodo: 'TODO: [Raison sociale / Nom légal]',
      taxIdTodo: 'TODO: [ICE / RC / N° fiscal]',
      cookieSettingsLabel: 'Gérer les cookies',
      links: [
        { label: 'Carte', href: '#menu' },
        { label: 'Histoire', href: '#chef' },
        { label: 'Nous trouver', href: '#visit' },
        { label: 'Confidentialité', href: '/fr/privacy', page: 'privacy' },
        { label: 'Cookies', href: '/fr/cookies', page: 'cookies' },
        { label: 'Conditions', href: '/fr/terms', page: 'terms' },
      ],
    },
    cookies: {
      regionLabel: 'Préférences de confidentialité et cookies',
      message:
        'Ce site n’utilise aucun cookie publicitaire ni d’analyse. La carte interactive OpenStreetMap est bloquée par défaut et n’envoie de requête à openstreetmap.org qu’avec votre accord.',
      policyLinkLabel: 'Politique de cookies',
      acceptLabel: 'Accepter',
      rejectLabel: 'Refuser',
    },
    legal: {
      backHome: 'Retour à l’accueil',
      privacyTitle: 'Politique de confidentialité',
      privacyParagraphs: [
        'Document provisoire à valider par le propriétaire — ne constitue pas un conseil juridique.',
        'Responsable du traitement : Anwal de Rome (raison sociale : TODO: [Raison sociale / Nom légal]), situé à TODO: [Adresse exacte], Guelmim, Maroc. Contact : téléphone 06 36 59 37 15 / e-mail TODO: [contact@email].',
        'Données collectées et finalité : ce site vitrine ne comporte aucun formulaire en ligne et ne dépose aucun traceur publicitaire ou analytique. Les seules données techniques sont celles strictement nécessaires à l’affichage du site par votre navigateur, ainsi que les informations que vous transmettez volontairement si vous appelez le 06 36 59 37 15 ou écrivez à TODO: [contact@email] pour une réservation ou un renseignement.',
        'Destinataires et sous-traitants : vos demandes téléphoniques ou par e-mail sont traitées uniquement par l’équipe d’Anwal de Rome. Si vous choisissez d’activer la carte interactive, des requêtes réseau techniques (adresse IP, en-têtes navigateur) sont transmises à OpenStreetMap Foundation (openstreetmap.org). Si vous cliquez vers Instagram, Facebook, Apple Maps ou Google Maps, leurs propres politiques s’appliquent.',
        'Durée de conservation : votre choix concernant la carte est enregistré localement dans votre navigateur jusqu’à modification ou suppression. Les échanges liés aux réservations ou demandes clients sont conservés pendant TODO: [Durée de conservation, ex. 12 mois].',
        'Vos droits : conformément à la réglementation applicable (notamment la loi 09-08 au Maroc), vous pouvez demander l’accès, la rectification ou la suppression de vos données en écrivant à TODO: [contact@email] ou en appelant le 06 36 59 37 15.',
      ],
      cookiesTitle: 'Politique de cookies',
      cookiesParagraphs: [
        'Document provisoire à valider par le propriétaire — ne constitue pas un conseil juridique.',
        'Stockage essentiel : ce site enregistre uniquement votre choix d’accepter ou de refuser la carte interactive dans le stockage local de votre navigateur (clé anwal_map_consent). Aucun cookie publicitaire, social ou d’analyse n’est utilisé.',
        'Carte interactive tierce (OpenStreetMap) : par défaut, l’intégration openstreetmap.org est bloquée afin qu’aucune donnée ne soit envoyée à un service tiers avant votre accord. Lorsque vous cliquez sur « Accepter » ou « Charger la carte », OpenStreetMap reçoit votre adresse IP et peut utiliser des ressources techniques nécessaires à l’affichage des tuiles cartographiques.',
        'Gestion de votre choix : vous pouvez modifier ou retirer votre consentement à tout moment via le lien « Gérer les cookies » en pied de page.',
      ],
      termsTitle: 'Mentions légales et conditions',
      termsParagraphs: [
        'Document provisoire à valider par le propriétaire — ne constitue pas un conseil juridique.',
        'Éditeur du site : Anwal de Rome — TODO: [Raison sociale / Nom légal] · N° d’enregistrement / fiscal : TODO: [ICE / RC / N° fiscal] · Adresse : TODO: [Adresse exacte], Guelmim, Maroc · Téléphone : 06 36 59 37 15 · E-mail : TODO: [contact@email] · Horaires : TODO: [Horaires d’ouverture exacts].',
        'Les plats, formules et tarifs affichés en dirhams marocains (DH) correspondent à la carte d’Anwal de Rome à Guelmim et sont susceptibles d’évoluer selon les disponibilités de saison.',
        'Les photographies des plats sont présentées à titre illustratif et peuvent légèrement différer du dressage servi en salle (TODO: [Remplacer par les photos réelles du restaurant]).',
      ],
    },
  },

  en: {
    locale: 'en',
    dir: 'ltr',
    brand: 'Anwal de Rome',
    skipToContent: 'Skip to main content',
    meta: {
      title: 'Anwal de Rome | Italian and Moroccan kitchen in Guelmim',
      description:
        'Pizza, pasta and gratins, tagine and pastilla, brochettes and grilled chicken: in Guelmim, Anwal de Rome brings two generous kitchens together under one roof.',
    },
    hero: {
      h1Line1: 'Rome meets Morocco',
      h1Line2: 'at one table',
      paragraph:
        'Pizza, pasta and gratins, tagine and pastilla, brochettes and grilled chicken: in Guelmim, Anwal de Rome brings two generous kitchens together under one roof.',
      cta: 'See the menu',
      scrollDownLabel: 'Scroll to our story',
      imageAlt:
        'Anwal de Rome dining table spread with basil Margherita pizza, steaming lamb and apricot tagine, and herb-roasted chicken',
      badgeRingText: 'Discover · Discover · ',
    },
    chef: {
      eyebrow: 'Our story',
      h2Line1: 'Two kitchens,',
      h2Line2: 'one table',
      p1: 'In Guelmim, Anwal de Rome brings together two culinary traditions: Italian cooking with its pizzas, pastas, and gratins, and Moroccan cooking with its soups, tajines, pastillas, and couscous. Here, both are shared around the very same table.',
      p2: 'The menu reaches from the grill to fast food: skewers and roasted chicken for hearty appetites, tacos, burgers, and sandwiches for quick cravings, followed by fresh salads, cold-pressed juices, mojitos, and desserts to finish gently. Everyone composes their own meal, solo, with family, or with friends.',
      signature: 'Bon appétit',
      portraitAlt:
        'Smiling cook in an olive apron garnishing a bowl with fresh mint beside clay tagines and an arched window',
    },
    plates: {
      eyebrow: 'House favourites',
      h2Line1: 'Four dishes,',
      h2Line2: 'four origins',
      dragHint: 'Drag',
      flipHint: 'Tap to see where it comes from',
      prevLabel: 'Previous dish',
      nextLabel: 'Next dish',
      flipAriaHint: 'Flip card to see the dish origin',
      items: [
        {
          id: 'margarita',
          image: ASSETS.dish1,
          imageAlt:
            'Margherita pizza with crisp blistered crust, tomato sauce, melted mozzarella, and whole basil leaves on dark slate',
          name: 'Pizza Margarita',
          description:
            'Melting mozzarella, tomato sauce, and fresh basil over a generous crust: a classic recipe on our menu made to share.',
          regionName: 'Naples, Campania',
          regionLine: 'Mozzarella, tomato, basil: a Neapolitan classic.',
        },
        {
          id: 'bolognaise',
          image: ASSETS.dish2,
          imageAlt:
            'Stoneware bowl of penne and spaghetti coated in rich meat ragù, grated cheese, and fresh herbs on a wooden table',
          name: 'Pasta Bolognese',
          description:
            'Penne or spaghetti coated in a slow-simmered meat ragù, served piping hot and aromatic: an Italian table classic made for sharing together.',
          regionName: 'Bologna, Emilia-Romagna',
          regionLine: 'Slow-simmered meat ragù was born in Bologna.',
        },
        {
          id: 'pastilla',
          image: ASSETS.dish3Poster,
          imageAlt:
            'Golden Moroccan pastilla topped with powdered sugar, cinnamon lattice, and toasted sliced almonds on a patterned plate beside mint tea',
          name: 'Chicken Pastilla',
          description:
            'Crisp, delicate flaky pastry wrapping tender spiced chicken with a sweet and savoury touch: a festive centerpiece of Moroccan cuisine.',
          regionName: 'Fez, Morocco',
          regionLine: 'Flaky and sweet-savoury, a classic of Fez cooking.',
        },
        {
          id: 'tajine',
          image: ASSETS.dish4,
          imageAlt:
            'Clay tagine simmering with spiced minced meat kefta balls, green olives, bell peppers, preserved lemon, and fresh cilantro',
          name: 'Minced Meat Tajine',
          description:
            'Spiced minced beef simmered slowly in the earthenware dish that gives the tajine its name: a warm, generous, and comforting Moroccan meal.',
          regionName: 'Morocco',
          regionLine: 'Named after the clay pot in which it simmers.',
        },
      ],
    },
    menu: {
      eyebrow: 'Full menu',
      h2Line1: 'The Anwal',
      h2Line2: 'menu',
      intro: 'From Rome to Morocco, the whole Anwal menu in one place.',
      currency: 'DH',
      notePrices: 'Prices in Moroccan dirhams (DH).',
      allergenNote:
        'Allergens: please tell our staff about any allergies or dietary requirements before ordering. TODO: [Add full allergen breakdown if required locally].',
      sweetsBannerEyebrow: 'Sweets & juice bar',
      sweetsBannerTitle: 'Desserts, crêpes, fresh juices & mojitos',
      tabBannerAlts: {
        marocain:
          'Golden Moroccan pastilla dusted with powdered sugar, cinnamon, and toasted sliced almonds on a patterned ceramic dish',
        italien:
          'Margherita pizza topped with tomato sauce, melted mozzarella, and fresh basil leaves on black slate',
        grill:
          'Earthenware kefta tagine simmering with green olives, sliced peppers, preserved lemon, and cilantro',
      },
    },
    visit: {
      eyebrow: 'Find us',
      h2Line1: 'At the table',
      h2Line2: 'in Guelmim',
      cityLabel: 'Location',
      addressValue: 'Guelmim, Morocco',
      streetAddressTodo: 'TODO: [Street address / District], Guelmim, Morocco',
      coordinatesLabel: '28.9903° N, 10.0642° W',
      reservationLabel: 'Reservations',
      phoneDisplay: '06 36 59 37 15',
      phoneHref: 'tel:+212636593715',
      callAction: 'Call to reserve',
      emailLabel: 'Email',
      emailTodo: 'TODO: [contact@email]',
      hoursLabel: 'Service & hours',
      openingHoursTodo: 'TODO: [Exact opening hours, e.g. 12:00 – 23:30]',
      hoursLines: [
        'Italian & Moroccan kitchen',
        'Dine-in & takeaway',
        'Lunch & dinner service',
        'Rfissa prepared every Wednesday',
        'Open daily',
      ],
      followLabel: 'Follow',
      instagramHandle: '@anwal_de_rome',
      instagramUrl: 'https://www.instagram.com/anwal_de_rome/',
      facebookLabel: 'Facebook',
      facebookUrl: 'https://www.facebook.com/Anwalderome',
      appleMapsLabel: 'Apple Maps',
      appleMapsUrl: 'https://maps.apple.com/?q=Anwal+de+Rome&ll=28.990287,-10.0642443',
      googleMapsLabel: 'Google Maps',
      googleMapsUrl: 'https://maps.app.goo.gl/a4B4punSW25xHDcV7',
      mapZoomIn: 'Zoom in',
      mapZoomOut: 'Zoom out',
      mapReset: 'Center map',
      mapHint: 'Drag to pan · wheel or pinch to zoom',
      mapLoadTitle: 'Interactive Map (OpenStreetMap)',
      mapLoadNotice:
        'To respect your privacy, the third-party OpenStreetMap embed only loads after you give consent.',
      mapLoadButton: 'Load map',
    },
    overlay: {
      navLabel: 'Navigation',
      openMenuLabel: 'Open menu',
      closeMenuLabel: 'Close menu',
      contactLabel: 'Social',
      findUsLabel: 'Find us',
      links: [
        { id: 'menu', href: '#menu', label: 'Menu', caption: 'The full menu' },
        { id: 'chef', href: '#chef', label: 'Story', caption: 'Our story' },
        { id: 'visit', href: '#visit', label: 'Find us', caption: 'Come and visit' },
      ],
    },
    footer: {
      copyright: '© 2026 Anwal de Rome',
      legalNameTodo: 'TODO: [Legal/business name]',
      taxIdTodo: 'TODO: [Registration / tax number]',
      cookieSettingsLabel: 'Cookie settings',
      links: [
        { label: 'Menu', href: '#menu' },
        { label: 'Story', href: '#chef' },
        { label: 'Find us', href: '#visit' },
        { label: 'Privacy', href: '/en/privacy', page: 'privacy' },
        { label: 'Cookies', href: '/en/cookies', page: 'cookies' },
        { label: 'Terms', href: '/en/terms', page: 'terms' },
      ],
    },
    cookies: {
      regionLabel: 'Privacy and cookie preferences',
      message:
        'This website uses no analytics or advertising cookies. The embedded OpenStreetMap view is blocked by default and only connects to openstreetmap.org if you choose Accept.',
      policyLinkLabel: 'Cookie Policy',
      acceptLabel: 'Accept',
      rejectLabel: 'Reject',
    },
    legal: {
      backHome: 'Back to home',
      privacyTitle: 'Privacy Policy',
      privacyParagraphs: [
        'Draft notice for owner review — does not constitute legal advice.',
        'Data controller: Anwal de Rome (legal entity: TODO: [Legal/business name]), located at TODO: [Street address], Guelmim, Morocco. Contact: phone 06 36 59 37 15 / email TODO: [contact@email].',
        'What we collect and why: this website contains no online forms, newsletter signups, or analytics/ad trackers. Basic technical connection data is processed by your browser to load the page, and any information you voluntarily share if you call 06 36 59 37 15 or email TODO: [contact@email] is used solely to respond to your booking or inquiry.',
        'Who processes it: direct inquiries are handled only by the Anwal de Rome team. If you choose to load the interactive map, your browser connects to OpenStreetMap Foundation (openstreetmap.org), which receives standard connection data such as your IP address. External links (Instagram, Facebook, Apple Maps, Google Maps) are governed by their own privacy policies.',
        'Retention: your map consent choice stays in browser storage until you change or clear it. Phone or email inquiry records are retained for TODO: [Retention period, e.g. 12 months].',
        'Your rights: under applicable data protection law (including Moroccan Law 09-08), you may request access, correction, or deletion of your personal data by emailing TODO: [contact@email] or calling 06 36 59 37 15.',
      ],
      cookiesTitle: 'Cookie Policy',
      cookiesParagraphs: [
        'Draft notice for owner review — does not constitute legal advice.',
        'Strictly necessary preference storage: we store only your decision to accept or reject the third-party map embed in your browser’s local storage (key: anwal_map_consent). No advertising, tracking, or analytics cookies are set.',
        'Optional third-party map (OpenStreetMap): by default, the openstreetmap.org iframe is blocked so no requests are sent without your consent. Clicking "Accept" or "Load map" fetches map tiles from OpenStreetMap.',
        'Managing consent: you can accept, reject, or change your preference at any time using the "Cookie settings" control in the footer.',
      ],
      termsTitle: 'Legal Notice & Terms',
      termsParagraphs: [
        'Draft notice for owner review — does not constitute legal advice.',
        'Publisher: Anwal de Rome — TODO: [Legal/business name] · Tax / business registration ID: TODO: [Registration / tax number] · Address: TODO: [Street address], Guelmim, Morocco · Phone: 06 36 59 37 15 · Email: TODO: [contact@email] · Opening hours: TODO: [Exact opening hours].',
        'All dishes, offers, and prices listed in Moroccan dirhams (DH) reflect the Anwal de Rome menu in Guelmim and remain subject to seasonal availability.',
        'Dish images on this site are illustrative previews and may differ from final plating served in the restaurant (TODO: [Replace with verified restaurant photos]).',
      ],
    },
  },

  ar: {
    locale: 'ar',
    dir: 'rtl',
    brand: 'أنوال دي روم',
    skipToContent: 'تخطي إلى المحتوى الرئيسي',
    meta: {
      title: 'أنوال دي روم | مطبخ إيطالي ومغربي في كلميم',
      description:
        'بيتزا ومعكرونة وغراتان، طاجين وبسطيلة، مشاوي ودجاج مشوي: في كلميم يجمع أنوال دي روم مطبخين سخيّين تحت سقف واحد.',
    },
    hero: {
      h1Line1: 'روما والمغرب',
      h1Line2: 'على مائدة واحدة',
      paragraph:
        'بيتزا ومعكرونة وغراتان، طاجين وبسطيلة، مشاوي ودجاج مشوي: في كلميم يجمع أنوال دي روم مطبخين سخيّين تحت سقف واحد.',
      cta: 'اكتشف القائمة',
      scrollDownLabel: 'الانتقال إلى حكايتنا',
      imageAlt:
        'مائدة أنوال دي روم تضم بيتزا مارغريتا بالريحان وطاجيناً ساخناً بالمشمش واللوز ودجاجاً مشوياً بالأعشاب',
      badgeRingText: '',
    },
    chef: {
      eyebrow: 'حكايتنا',
      h2Line1: 'مطبخان،',
      h2Line2: 'ومائدة واحدة',
      p1: 'في كلميم، يجمع أنوال دي روم بين تقاليد مطبخين عريقين: المطبخ الإيطالي بالبيتزا والمعكرونة والغراتان، والمطبخ المغربي الأصيل بالحريرة والطاجين والبسطيلة والكسكس. هنا تجتمع النكهتان في ضيافة واحدة على نفس المائدة.',
      p2: 'تمتد القائمة من المشاوي والدجاج بالدغميرة إلى الوجبات السريعة من طاكوس وبرغر وساندويتشات، مروراً بالسلطات المنعشة والعصائر الطازجة والموهيتو والتحليات اللذيذة. كل ضيف يختار وجبته على ذوقه، مع العائلة أو الأصدقاء، في أجواء دافئة.',
      signature: 'بالهناء والشفاء',
      portraitAlt:
        'طاهية مبتسمة بمئزر أخضر تزيّن طبقاً بأوراق النعناع الطازجة بجانب طواجن فخارية ونافذة مقوسة',
    },
    plates: {
      eyebrow: 'أطباقنا المميزة',
      h2Line1: 'أربعة أطباق',
      h2Line2: 'وأربعة أصول',
      dragHint: 'اسحب',
      flipHint: 'المس لمعرفة الأصل',
      prevLabel: 'الطبق السابق',
      nextLabel: 'الطبق التالي',
      flipAriaHint: 'اقلب البطاقة لمعرفة أصل الطبق',
      items: [
        {
          id: 'margarita',
          image: ASSETS.dish1,
          imageAlt:
            'بيتزا مارغريتا بعجينة مقرمشة مغطاة بصلصة الطماطم وجبنة الموتزاريلا وأوراق الريحان الطازجة فوق لوح حجري داكن',
          name: 'بيتزا مارغريتا',
          description:
            'جبنة موتزاريلا ذائبة وصلصة طماطم طازجة مع أوراق الريحان فوق عجينة شهية: وصفة كلاسيكية محبوبة للمشاركة على المائدة.',
          regionName: 'نابولي، كامبانيا',
          regionLine: 'موتزاريلا وطماطم وريحان: وصفة تقليدية وُلدت في نابولي.',
        },
        {
          id: 'bolognaise',
          image: ASSETS.dish2,
          imageAlt:
            'وعاء من معكرونة بيني وسباغيتي بصلصة اللحم والجبن المبشور والأعشاب الطازجة على طاولة خشبية',
          name: 'معكرونة بولونيز',
          description:
            'بيني أو سباغيتي مغطاة بصلصة اللحم المطهوة على نار هادئة، تُقدّم ساخنة وعطرة: طبق إيطالي كلاسيكي مثالي للمشاركة.',
          regionName: 'بولونيا، إميليا رومانيا',
          regionLine: 'صلصة الراغو المطهوة ببطء تعود أصولها إلى بولونيا.',
        },
        {
          id: 'pastilla',
          image: ASSETS.dish3Poster,
          imageAlt:
            'بسطيلة مغربية ذهبية مزينة بالسكر الناعم والقرفة وشرائح اللوز المحمصة في طبق تقليدي مع كأس شاي بالنعناع',
          name: 'بسطيلة دجاج',
          description:
            'عجينة ورقة مقرمشة تحيط بدجاج متبل طري بلمسة تجمع بين الحلو والمالح: طبق الضيافة المغربي العريق في كل المناسبات.',
          regionName: 'فاس، المغرب',
          regionLine: 'مقرمشة بين الحلو والمالح، طبق تقليدي من المطبخ الفاسي.',
        },
        {
          id: 'tajine',
          image: ASSETS.dish4,
          imageAlt:
            'طاجين فخاري يضم كرات الكفتة المتبلة مع الزيتون الأخضر والفلفل والليمون المصبر والكزبرة الطازجة',
          name: 'طاجين كفتة',
          description:
            'كفتة متبلة مطهوة ببطء مع صلصة الطماطم والتوابل في إناء الفخار التقليدي الذي يحمل اسم الطاجين: وجبة ساخنة وسخية.',
          regionName: 'المغرب',
          regionLine: 'يحمل اسم إناء الطين التقليدي الذي يُطهى فيه.',
        },
      ],
    },
    menu: {
      eyebrow: 'القائمة الكاملة',
      h2Line1: 'قائمة',
      h2Line2: 'أنوال',
      intro: 'من روما إلى المغرب، قائمة أنوال كاملة في مكان واحد.',
      currency: 'DH',
      notePrices: 'الأسعار بالدرهم المغربي.',
      allergenNote:
        'مسببات الحساسية: يُرجى إبلاغ فريقنا بأي حساسية غذائية أو متطلبات خاصة قبل الطلب. TODO: [أضف قائمة مسببات الحساسية التفصيلية إذا كانت مطلوبة محلياً].',
      sweetsBannerEyebrow: 'حلويات وعصائر',
      sweetsBannerTitle: 'تحليات، كريب، عصائر طازجة وموهيتو',
      tabBannerAlts: {
        marocain:
          'بسطيلة مغربية ذهبية مزينة بالسكر الناعم والقرفة واللوز المحمص في طبق خزفي تقليدي',
        italien:
          'بيتزا مارغريتا بصلصة الطماطم والموتزاريلا الذائبة وأوراق الريحان فوق لوح حجري داكن',
        grill:
          'طاجين كفتة فخاري بالزيتون الأخضر والفلفل والليمون المصبر والكزبرة الطازجة',
      },
    },
    visit: {
      eyebrow: 'عنواننا',
      h2Line1: 'زورونا',
      h2Line2: 'في كلميم',
      cityLabel: 'الموقع',
      addressValue: 'كلميم، المغرب',
      streetAddressTodo: 'TODO: [العنوان التفصيلي / الحي]، كلميم، المغرب',
      coordinatesLabel: '28.9903° N, 10.0642° W',
      reservationLabel: 'للحجز',
      phoneDisplay: '06 36 59 37 15',
      phoneHref: 'tel:+212636593715',
      callAction: 'اتصل للحجز',
      emailLabel: 'البريد الإلكتروني',
      emailTodo: 'TODO: [contact@email]',
      hoursLabel: 'الخدمة وساعات العمل',
      openingHoursTodo: 'TODO: [ساعات العمل الدقيقة، مثلاً 12:00 – 23:30]',
      hoursLines: [
        'مطبخ إيطالي ومغربي',
        'في المطعم وللأخذ معكم',
        'خدمة مستمرة للغداء والعشاء',
        'رفيسة تحضّر كل يوم أربعاء',
        'مفتوح طوال الأسبوع',
      ],
      followLabel: 'تابعونا',
      instagramHandle: '@anwal_de_rome',
      instagramUrl: 'https://www.instagram.com/anwal_de_rome/',
      facebookLabel: 'فيسبوك',
      facebookUrl: 'https://www.facebook.com/Anwalderome',
      appleMapsLabel: 'خرائط آيفون',
      appleMapsUrl: 'https://maps.apple.com/?q=Anwal+de+Rome&ll=28.990287,-10.0642443',
      googleMapsLabel: 'خرائط غوغل',
      googleMapsUrl: 'https://maps.app.goo.gl/a4B4punSW25xHDcV7',
      mapZoomIn: 'تكبير',
      mapZoomOut: 'تصغير',
      mapReset: 'توسيط الخريطة',
      mapHint: 'اسحب للتحريك · مرّر أو قرّب للتكبير',
      mapLoadTitle: 'الخريطة التفاعلية (OpenStreetMap)',
      mapLoadNotice:
        'احتراماً لخصوصيتكم، لا يتم تحميل خريطة OpenStreetMap الخارجية إلا بعد موافقتكم.',
      mapLoadButton: 'تحميل الخريطة',
    },
    overlay: {
      navLabel: 'التنقل',
      openMenuLabel: 'افتح القائمة',
      closeMenuLabel: 'أغلق القائمة',
      contactLabel: 'التواصل',
      findUsLabel: 'عنواننا',
      links: [
        { id: 'menu', href: '#menu', label: 'القائمة', caption: 'القائمة كاملة' },
        { id: 'chef', href: '#chef', label: 'حكايتنا', caption: 'حكايتنا' },
        { id: 'visit', href: '#visit', label: 'عنواننا', caption: 'زورونا' },
      ],
    },
    footer: {
      copyright: '© 2026 أنوال دي روم',
      legalNameTodo: 'TODO: [الاسم القانوني للشركة]',
      taxIdTodo: 'TODO: [الرقم الضريبي / السجل التجاري / ICE]',
      cookieSettingsLabel: 'إعدادات الكوكيز',
      links: [
        { label: 'القائمة', href: '#menu' },
        { label: 'حكايتنا', href: '#chef' },
        { label: 'عنواننا', href: '#visit' },
        { label: 'الخصوصية', href: '/ar/privacy', page: 'privacy' },
        { label: 'الكوكيز', href: '/ar/cookies', page: 'cookies' },
        { label: 'الشروط', href: '/ar/terms', page: 'terms' },
      ],
    },
    cookies: {
      regionLabel: 'تفضيلات الخصوصية وملفات تعريف الارتباط',
      message:
        'لا يستخدم هذا الموقع أي ملفات تتبع إعلانية أو تحليلية. يتم حجب خريطة OpenStreetMap التفاعلية افتراضياً ولا تتصل بـ openstreetmap.org إلا عند الضغط على «قبول».',
      policyLinkLabel: 'سياسة الكوكيز',
      acceptLabel: 'قبول',
      rejectLabel: 'رفض',
    },
    legal: {
      backHome: 'العودة إلى الرئيسية',
      privacyTitle: 'سياسة الخصوصية',
      privacyParagraphs: [
        'مسودة أولية للمراجعة من طرف المالك — لا تُعد استشارة قانونية.',
        'المسؤول عن المعالجة: أنوال دي روم (الاسم القانوني: TODO: [الاسم القانوني للشركة])، العنوان: TODO: [العنوان التفصيلي]، كلميم، المغرب. التواصل: الهاتف 06 36 59 37 15 / البريد الإلكتروني TODO: [contact@email].',
        'البيانات والغرض منها: لا يحتوي هذا الموقع على استمارات حجز أو اشتراك في نشرات بريدية أو أدوات تتبع إعلانية. تقتصر البيانات التقنية على ما يحتاجه المتصفح لعرض الصفحة، إضافةً إلى أي معلومات تقدمونها طوعاً عند الاتصال بالرقم 06 36 59 37 15 أو مراسلتنا عبر TODO: [contact@email] للاستفسار أو الحجز.',
        'الأطراف المعالجة: يعالج فريق أنوال دي روم طلبات الهاتف والبريد الإلكتروني فقط. وفي حال اختياركم تفعيل الخريطة التفاعلية، يتصل المتصفح بخدمة OpenStreetMap Foundation (openstreetmap.org) التي تتلقى عنوان IP وبيانات الاتصال الأساسية. تخضع الروابط الخارجية (إنستغرام، فيسبوك، خرائط آبل وغوغل) لسياسات الخصوصية الخاصة بها.',
        'مدة الاحتفاظ: يُحفظ اختياركم بخصوص الخريطة محلياً في المتصفح إلى حين تغييره أو مسحه. وتُحفظ مراسلات الحجز والاستفسارات لمدة TODO: [مدة الاحتفاظ، مثلاً 12 شهراً].',
        'حقوقكم: طبقاً للقوانين المعمول بها (بما فيها القانون 09-08 بالمغرب)، يمكنكم طلب الاطلاع على بياناتكم أو تصحيحها أو حذفها عبر البريد الإلكتروني TODO: [contact@email] أو الهاتف 06 36 59 37 15.',
      ],
      cookiesTitle: 'سياسة ملفات تعريف الارتباط (الكوكيز)',
      cookiesParagraphs: [
        'مسودة أولية للمراجعة من طرف المالك — لا تُعد استشارة قانونية.',
        'التخزين الأساسي: يحفظ الموقع اختياركم لقبول أو رفض الخريطة التفاعلية فقط في التخزين المحلي للمتصفح (anwal_map_consent)، ولا يضع أي ملفات إعلانية أو تحليلية.',
        'خريطة الطرف الثالث الاختيارية (OpenStreetMap): يكون إطار openstreetmap.org محجوباً افتراضياً لمنع إرسال أي طلب خارجي قبل موافقتكم. يؤدي النقر على «قبول» أو «تحميل الخريطة» إلى تحميل الخريطة من OpenStreetMap.',
        'إدارة موافقتكم: يمكنكم تعديل قراركم أو سحبه في أي وقت عبر زر «إعدادات الكوكيز» في أسفل الصفحة.',
      ],
      termsTitle: 'البيانات القانونية والشروط',
      termsParagraphs: [
        'مسودة أولية للمراجعة من طرف المالك — لا تُعد استشارة قانونية.',
        'الناشر: أنوال دي روم — TODO: [الاسم القانوني للشركة] · الرقم الضريبي / السجل التجاري: TODO: [الرقم الضريبي / السجل التجاري / ICE] · العنوان: TODO: [العنوان التفصيلي]، كلميم، المغرب · الهاتف: 06 36 59 37 15 · البريد الإلكتروني: TODO: [contact@email] · ساعات العمل: TODO: [ساعات العمل الدقيقة].',
        'الأسعار المعروضة بالدرهم المغربي تعبّر عن قائمة أنوال دي روم في كلميم وقد تتغير حسب توفر المكونات الموسمية.',
        'الصور المعروضة للأطباق توضيحية وقد تختلف عن التقديم الفعلي في المطعم (TODO: [استبدالها بصور حقيقية للمطعم]).',
      ],
    },
  },
};
