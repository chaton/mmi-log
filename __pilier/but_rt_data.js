if (typeof DIPLOMAS_DATA === 'undefined') window.DIPLOMAS_DATA = {};
window.DIPLOMAS_DATA['but_rt'] = {
  "id": "but_rt",
  "title": "B.U.T. Réseaux et Télécommunications",
  "years": [
    {
      "id": "1",
      "label": "1ère Année (B.U.T. 1)"
    },
    {
      "id": "2",
      "label": "2ème Année (B.U.T. 2)"
    },
    {
      "id": "3",
      "label": "3ème Année (B.U.T. 3)"
    }
  ],
  "competencies": [
    {
      "key": "administrer",
      "title": "Administrer",
      "icon": "shield",
      "color": "#e11d48",
      "acs": [
        {
          "id": "AC11.01",
          "level": 1,
          "desc": "Maîtriser l'architecture des systèmes numériques et les principes fondamentaux de l'Internet."
        },
        {
          "id": "AC11.02",
          "level": 1,
          "desc": "Configurer les fonctions de base d'un réseau local (commutation, VLANs, adressage IP)."
        },
        {
          "id": "AC11.03",
          "level": 1,
          "desc": "Administrer un système client et serveur mono-utilisateur (Linux/Windows)."
        },
        {
          "id": "AC12.01",
          "level": 2,
          "desc": "Mettre en œuvre le routage IP inter-VLANs et dynamique (OSPF)."
        },
        {
          "id": "AC12.02",
          "level": 2,
          "desc": "Sécuriser les accès et les services d'infrastructures réseaux (pare-feu, ACLs)."
        },
        {
          "id": "AC12.03",
          "level": 2,
          "desc": "Gérer les services d'infrastructure réseau (DNS, DHCP, serveurs Web) en environnement virtualisé."
        },
        {
          "id": "AC13.01",
          "level": 3,
          "desc": "Concevoir des architectures réseaux complexes résilientes et hautement disponibles."
        },
        {
          "id": "AC13.02",
          "level": 3,
          "desc": "Superviser la qualité de service (QoS) et les performances des infrastructures réseaux."
        },
        {
          "id": "AC13.03",
          "level": 3,
          "desc": "Auditer la sécurité des infrastructures et proposer des plans de remédiation contre les menaces."
        }
      ]
    },
    {
      "key": "connecter",
      "title": "Connecter",
      "icon": "signal",
      "color": "#8b5cf6",
      "acs": [
        {
          "id": "AC21.01",
          "level": 1,
          "desc": "Comprendre les lois fondamentales de la transmission de signaux (propagation, support cuivre/fibre)."
        },
        {
          "id": "AC21.02",
          "level": 1,
          "desc": "Mesurer, analyser et interpréter les caractéristiques physiques des supports de transmission."
        },
        {
          "id": "AC21.03",
          "level": 1,
          "desc": "Installer et tester les équipements d'accès terminaux (postes VoIP, modems)."
        },
        {
          "id": "AC22.01",
          "level": 2,
          "desc": "Déployer et configurer des supports de transmission complexes (faisceaux hertziens, fibre optique FTTH)."
        },
        {
          "id": "AC22.02",
          "level": 2,
          "desc": "Configurer et déployer des services de voix sur IP (VoIP/ToIP, IPBX) et de visioconférence."
        },
        {
          "id": "AC22.03",
          "level": 2,
          "desc": "Mettre en œuvre des réseaux sans fil locaux et cellulaires (Wi-Fi, 4G/5G)."
        },
        {
          "id": "AC23.01",
          "level": 3,
          "desc": "Modéliser et dimensionner les supports de transmission à très haut débit."
        },
        {
          "id": "AC23.02",
          "level": 3,
          "desc": "Intégrer et interconnecter des architectures de réseaux opérateurs multiservices."
        },
        {
          "id": "AC23.03",
          "level": 3,
          "desc": "Concevoir des solutions de mobilité d'entreprise et d'Internet des Objets (IoT) à grande échelle."
        }
      ]
    },
    {
      "key": "programmer",
      "title": "Programmer",
      "icon": "code",
      "color": "#0284c7",
      "acs": [
        {
          "id": "AC31.01",
          "level": 1,
          "desc": "Concevoir des algorithmes simples et programmer dans un langage structuré (Python)."
        },
        {
          "id": "AC31.02",
          "level": 1,
          "desc": "Utiliser des bases de données relationnelles pour stocker et interroger des données réseaux (SQL)."
        },
        {
          "id": "AC31.03",
          "level": 1,
          "desc": "Écrire des scripts d'administration système de base (Bash/PowerShell)."
        },
        {
          "id": "AC32.01",
          "level": 2,
          "desc": "Développer des scripts avancés pour l'automatisation de tâches d'administration et de supervision réseau."
        },
        {
          "id": "AC32.02",
          "level": 2,
          "desc": "Interagir avec les équipements réseaux via des API programmables (REST, Netconf)."
        },
        {
          "id": "AC32.03",
          "level": 2,
          "desc": "Mettre en œuvre une démarche DevOps (Git, Docker, CI/CD) pour l'intégration de services R&T."
        },
        {
          "id": "AC33.01",
          "level": 3,
          "desc": "Concevoir des architectures d'automatisation de type Infrastructure as Code (Ansible, Terraform)."
        },
        {
          "id": "AC33.02",
          "level": 3,
          "desc": "Développer des microservices et outils personnalisés de gestion d'infrastructures Cloud."
        },
        {
          "id": "AC33.03",
          "level": 3,
          "desc": "Intégrer des tableaux de bord de supervision et d'analyse de données réseaux."
        }
      ]
    }
  ],
  "tracks": [
    {
      "id": "cyber",
      "label": "Cybersécurité",
      "mapping": {
        "major": ["administrer", "connecter"],
        "minor": ["programmer"]
      },
      "ac3Descs": {
        "AC13.01": "Concevoir des architectures réseaux complexes hautement sécurisées (DMZ, filtrage applicatif).",
        "AC13.02": "Superviser la sécurité globale des réseaux et détecter les anomalies de trafic (SIEM, IDS/IPS).",
        "AC13.03": "Auditer et corriger les failles de sécurité physiques et logicielles des infrastructures réseaux.",
        "AC23.01": "Chiffrer et sécuriser les supports de transmission physiques et hertziens.",
        "AC23.02": "Sécuriser les interconnexions de réseaux d'opérateurs et VPNs (IPSec, SSL/TLS, MPLS).",
        "AC23.03": "Concevoir des réseaux IoT et mobiles dotés de politiques strictes de contrôle d'accès.",
        "AC33.01": "Automatiser le déploiement et la mise à jour des équipements de sécurité.",
        "AC33.02": "Développer des scripts d'analyse automatique de vulnérabilités réseaux.",
        "AC33.03": "Intégrer des indicateurs de sécurité au sein de tableaux de bord."
      }
    },
    {
      "id": "rom",
      "label": "Réseaux Opérateurs et Multimédia",
      "mapping": {
        "major": ["administrer", "connecter"],
        "minor": ["programmer"]
      },
      "ac3Descs": {
        "AC13.01": "Concevoir des architectures coeurs de réseaux opérateurs robustes.",
        "AC13.02": "Superviser la bande passante et optimiser la qualité de service (QoS) pour le streaming et la VoIP.",
        "AC13.03": "Identifier les goulets d'étranglement de trafic et déployer des mécanismes de répartition de charge.",
        "AC23.01": "Dimensionner et raccorder des boucles locales de fibre optique (FTTH) et réseaux hertziens.",
        "AC23.02": "Déployer et configurer des passerelles d'interconnexion ToIP et de diffusion de flux IPTV.",
        "AC23.03": "Gérer la mobilité et l'intégration des flux multimédias sur les infrastructures Wi-Fi et 5G.",
        "AC33.01": "Automatiser le provisionnement de comptes clients et d'accès VoIP.",
        "AC33.02": "Développer des outils de test et de diagnostic de gigue et de perte de paquets.",
        "AC33.03": "Intégrer des visualisations temps réel des débits et latences réseaux."
      }
    },
    {
      "id": "cloud",
      "label": "Développement Système et Cloud",
      "mapping": {
        "major": ["administrer", "programmer"],
        "minor": ["connecter"]
      },
      "ac3Descs": {
        "AC13.01": "Concevoir et administrer des infrastructures Cloud hybrides (AWS, OpenStack).",
        "AC13.02": "Superviser l'allocation dynamique des ressources virtuelles et des serveurs de stockage.",
        "AC13.03": "Assurer la sécurité logique et le contrôle d'accès dans les environnements de virtualisation.",
        "AC23.01": "Dimensionner les liaisons network haut débit d'interconnexion de datacenters.",
        "AC23.02": "Déployer des passerelles d'accès réseaux sécurisées pour les utilisateurs distants.",
        "AC23.03": "Mettre en œuvre des architectures SDN (Software-Defined Networking) d'orchestration de flux.",
        "AC33.01": "Concevoir des scripts Ansible et Terraform pour déployer des infrastructures virtuelles (IaC).",
        "AC33.02": "Développer des applications et API pour la gestion automatisée des conteneurs (Kubernetes).",
        "AC33.03": "Intégrer des tableaux de bord Grafana/Prometheus de suivi des serveurs Cloud."
      }
    }
  ]
};
