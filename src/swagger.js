const swaggerJsdoc = require('swagger-jsdoc')

const options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'API Logistique LEGENDRE',
      version: '1.0.0',
      description: 'API de gestion de tournées, livraisons, clients et logistique'
    },
    servers: [
      {
        url: 'http://localhost:3000/api/v1',
        description: 'Local server'
      }
    ],
    components: {
      securitySchemes: {
        bearerAuth: {
          type: 'http',
          scheme: 'bearer',
          bearerFormat: 'JWT'
        }
      },

      schemas: {
        User: {
          type: 'object',
          properties: {
            id: { type: 'string', format: 'uuid' },
            email: { type: 'string' },
            role: { type: 'string', example: 'CHAUFFEUR' }
          }
        },
        Tournee: {
          type: 'object',
          properties: {
            id: { type: 'string', format: 'uuid' },
            date: { type: 'string', format: 'date-time' },
            chauffeurId: { type: 'string', format: 'uuid' }
          }
        },
        Livraison: {
          type: 'object',
          properties: {
            id: { type: 'string', format: 'uuid' },
            heure_prevue: { type: 'string', format: 'date-time' },
            statut: { type: 'string', example: 'EN_ATTENTE' },
            tourneeId: { type: 'string', format: 'uuid' },
            clientId: { type: 'string', format: 'uuid' },
            adresseId: { type: 'string', format: 'uuid' }
          }
        },
        Client: {
          type: 'object',
          properties: {
            id: { type: 'string', format: 'uuid' },
            nom: { type: 'string' },
            telephone: { type: 'string' },
            userId: { type: 'string', format: 'uuid' }
          }
        },
        Marchandise: {
          type: 'object',
          properties: {
            id: { type: 'string', format: 'uuid' },
            nom: { type: 'string' },
            poids: { type: 'number' },
            volume: { type: 'number' }
          }
        },
        Adresse: {
          type: 'object',
          properties: {
            id: { type: 'string', format: 'uuid' },
            rue: { type: 'string' },
            ville: { type: 'string' },
            code_postal: { type: 'string' },
            pays: { type: 'string' }
          }
        },
        Chauffeur: {
          type: 'object',
          properties: {
            id: { type: 'string', format: 'uuid' },
            nom: { type: 'string' },
            prenom: { type: 'string' },
            telephone: { type: 'string' },
            userId: { type: 'string', format: 'uuid' }
          }
        }
      }
    },
    security: [{ bearerAuth: [] }]
  },
  apis: []
}

const swaggerSpec = swaggerJsdoc(options)

swaggerSpec.paths = {

  // ======================
  // AUTH
  // ======================
  "/auth/register": {
    post: {
      tags: ["Auth"],
      summary: "Inscription utilisateur",
      requestBody: {
        required: true,
        content: {
          "application/json": {
            schema: {
              type: "object",
              properties: {
                email: { type: "string", example: "nouveau@test.fr" },
                password: { type: "string", example: "password123" },
                role: { type: "string", example: "CHAUFFEUR" }
              },
              required: ["email", "password", "role"]
            }
          }
        }
      },
      responses: { "201": { description: "User created" } }
    }
  },

  "/auth/login": {
    post: {
      tags: ["Auth"],
      summary: "Connexion utilisateur",
      requestBody: {
        required: true,
        content: {
          "application/json": {
            schema: {
              type: "object",
              properties: {
                email: { type: "string", example: "admin@legendre.fr" },
                password: { type: "string", example: "password123" }
              }
            }
          }
        }
      },
      responses: { "200": { description: "JWT token" } }
    }
  },

  // ======================
  // USERS / PROFILE
  // ======================
  "/profile": {
    get: {
      tags: ["Users"],
      summary: "Profil utilisateur connecté",
      responses: { "200": { description: "User profile" } }
    }
  },

  "/users": {
    get: {
      tags: ["Users"],
      summary: "Liste utilisateurs (admin)",
      responses: { "200": { description: "OK" } }
    }
  },

  // ======================
  // CHAUFFEURS
  // ======================
  "/chauffeurs": {
    get: {
      tags: ["Chauffeurs"],
      summary: "Liste chauffeurs",
      responses: { "200": { description: "OK" } }
    }
  },

  "/chauffeurs/{id}": {
    get: {
      tags: ["Chauffeurs"],
      summary: "Chauffeur par ID",
      parameters: [{ name: "id", in: "path", required: true, schema: { type: "string", format: "uuid" } }],
      responses: { "200": { description: "OK" } }
    }
  },

  // ======================
  // TOURNEES
  // ======================
  "/tournees/me": {
    get: {
      tags: ["Tournees"],
      summary: "Tournées du chauffeur connecté",
      responses: { "200": { description: "OK" } }
    }
  },

  "/tournees": {
    post: {
      tags: ["Tournees"],
      summary: "Créer tournée (admin)",
      requestBody: {
        required: true,
        content: {
          "application/json": {
            schema: {
              type: "object",
              properties: {
                date: { type: "string", format: "date-time", example: "2026-04-15T08:00:00Z" },
                chauffeurId: { type: "string", format: "uuid", example: "remplacer-par-un-vrai-uuid" }
              },
              required: ["date", "chauffeurId"]
            }
          }
        }
      },
      responses: { "201": { description: "Created" } }
    }
  },

  "/tournees/{id}": {
    get: {
      tags: ["Tournees"],
      summary: "Détail tournée",
      parameters: [{ name: "id", in: "path", required: true, schema: { type: "string", format: "uuid" } }],
      responses: { "200": { description: "OK" } }
    }
  },

  // ======================
  // LIVRAISONS
  // ======================
  "/tournees/{id}/livraisons": {
    get: {
      tags: ["Livraisons"],
      summary: "Livraisons d'une tournée",
      parameters: [{ name: "id", in: "path", required: true, schema: { type: "string", format: "uuid" } }],
      responses: { "200": { description: "OK" } }
    }
  },

  "/livraisons": {
    post: {
      tags: ["Livraisons"],
      summary: "Créer livraison (admin)",
      requestBody: {
        required: true,
        content: {
          "application/json": {
            schema: {
              type: "object",
              properties: {
                heure_prevue: { type: "string", format: "date-time", example: "2026-04-15T10:30:00Z" },
                tourneeId: { type: "string", format: "uuid" },
                clientId: { type: "string", format: "uuid" },
                adresseId: { type: "string", format: "uuid" }
              },
              required: ["tourneeId", "clientId", "adresseId"]
            }
          }
        }
      },
      responses: { "201": { description: "Created" } }
    }
  },

  "/livraisons/me": {
    get: {
      tags: ["Livraisons"],
      summary: "Livraisons du client connecté",
      responses: { "200": { description: "OK" } }
    }
  },

  "/livraisons/{id}/statut": {
    patch: {
      tags: ["Livraisons"],
      summary: "Modifier statut livraison",
      parameters: [{ name: "id", in: "path", required: true, schema: { type: "string", format: "uuid" } }],
      requestBody: {
        required: true,
        content: {
          "application/json": {
            schema: {
              type: "object",
              properties: {
                statut: { type: "string", example: "LIVREE" }
              }
            }
          }
        }
      },
      responses: { "200": { description: "Updated" } }
    }
  },

  // ======================
  // CLIENTS
  // ======================
  "/clients": {
    get: {
      tags: ["Clients"],
      summary: "Liste tous les clients (Admin uniquement)",
      security: [{ "bearerAuth": [] }],
      responses: {
        "200": {
          description: "Liste des clients récupérée avec succès",
          content: {
            "application/json": {
              schema: {
                type: "array",
                items: { "$ref": "#/components/schemas/Client" }
              }
            }
          }
        },
        "403": { "description": "Accès refusé - Admin requis" }
      }
    }
  },

  "/clients/{id}": {
    get: {
      tags: ["Clients"],
      summary: "Client par ID",
      parameters: [{ name: "id", in: "path", required: true, schema: { type: "string", format: "uuid" } }],
      responses: { "200": { description: "OK" } }
    }
  },

  // ======================
  // MARCHANDISES
  // ======================
  "/marchandises": {
    get: {
      tags: ["Marchandises"],
      summary: "Liste marchandises",
      responses: { "200": { description: "OK" } }
    },
    post: {
      tags: ["Marchandises"],
      summary: "Créer marchandise (Admin)",
      requestBody: { // 👈 VOILÀ LE BLOC QUI MANQUAIT !
        required: true,
        content: {
          "application/json": {
            schema: {
              type: "object",
              properties: {
                nom: { type: "string", example: "Fût de bière" },
                poids: { type: "number", example: 30.5 },
                volume: { type: "number", example: 0.2 }
              },
              required: ["nom", "poids", "volume"]
            }
          }
        }
      },
      responses: { "201": { description: "Created" } }
    }
  },

  // ======================
  // ADRESSES
  // ======================
  "/adresses": {
    get: {
      tags: ["Adresses"],
      summary: "Liste adresses",
      responses: { "200": { description: "OK" } }
    },
    post: {
      tags: ["Adresses"],
      summary: "Créer adresse",
      requestBody: { // 👈 AJOUTÉ ICI AUSSI
        required: true,
        content: {
          "application/json": {
            schema: {
              type: "object",
              properties: {
                rue: { type: "string", example: "10 Rue des Lilas" },
                ville: { type: "string", example: "Chartres" },
                code_postal: { type: "string", example: "28000" },
                pays: { type: "string", example: "France" }
              },
              required: ["rue", "ville", "code_postal", "pays"]
            }
          }
        }
      },
      responses: { "201": { description: "Created" } }
    }
  },

  "/adresses/{id}": {
    get: {
      tags: ["Adresses"],
      summary: "Adresse par ID",
      parameters: [{ name: "id", in: "path", required: true, schema: { type: "string", format: "uuid" } }],
      responses: { "200": { description: "OK" } }
    }
  }
}

module.exports = swaggerSpec