-- CreateTable
CREATE TABLE "User" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "email" TEXT NOT NULL,
    "password" TEXT NOT NULL,
    "role" TEXT NOT NULL DEFAULT 'CLIENT'
);

-- CreateTable
CREATE TABLE "Chauffeur" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "nom" TEXT NOT NULL,
    "prenom" TEXT NOT NULL,
    "telephone" TEXT,
    "userId" TEXT NOT NULL,
    CONSTRAINT "Chauffeur_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "Client" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "nom" TEXT NOT NULL,
    "telephone" TEXT,
    "userId" TEXT NOT NULL,
    CONSTRAINT "Client_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "Tournee" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "date" DATETIME NOT NULL,
    "chauffeurId" TEXT NOT NULL,
    CONSTRAINT "Tournee_chauffeurId_fkey" FOREIGN KEY ("chauffeurId") REFERENCES "Chauffeur" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "Livraison" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "heure_prevue" DATETIME,
    "statut" TEXT NOT NULL DEFAULT 'EN_ATTENTE',
    "tourneeId" TEXT NOT NULL,
    "clientId" TEXT NOT NULL,
    "adresseId" TEXT NOT NULL,
    CONSTRAINT "Livraison_tourneeId_fkey" FOREIGN KEY ("tourneeId") REFERENCES "Tournee" ("id") ON DELETE RESTRICT ON UPDATE CASCADE,
    CONSTRAINT "Livraison_clientId_fkey" FOREIGN KEY ("clientId") REFERENCES "Client" ("id") ON DELETE RESTRICT ON UPDATE CASCADE,
    CONSTRAINT "Livraison_adresseId_fkey" FOREIGN KEY ("adresseId") REFERENCES "Adresse" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "Adresse" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "rue" TEXT NOT NULL,
    "ville" TEXT NOT NULL,
    "code_postal" TEXT NOT NULL,
    "pays" TEXT NOT NULL
);

-- CreateTable
CREATE TABLE "Marchandise" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "nom" TEXT NOT NULL,
    "poids" REAL NOT NULL,
    "volume" REAL NOT NULL
);

-- CreateTable
CREATE TABLE "Livraison_Marchandise" (
    "livraisonId" TEXT NOT NULL,
    "marchandiseId" TEXT NOT NULL,
    "quantite" INTEGER NOT NULL,

    PRIMARY KEY ("livraisonId", "marchandiseId"),
    CONSTRAINT "Livraison_Marchandise_livraisonId_fkey" FOREIGN KEY ("livraisonId") REFERENCES "Livraison" ("id") ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT "Livraison_Marchandise_marchandiseId_fkey" FOREIGN KEY ("marchandiseId") REFERENCES "Marchandise" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateIndex
CREATE UNIQUE INDEX "User_email_key" ON "User"("email");

-- CreateIndex
CREATE UNIQUE INDEX "Chauffeur_userId_key" ON "Chauffeur"("userId");

-- CreateIndex
CREATE UNIQUE INDEX "Client_userId_key" ON "Client"("userId");
