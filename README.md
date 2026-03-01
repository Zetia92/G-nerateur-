# Générateur - Outil perso d'amélioration d'image

Mini site statique inspiré d'un outil d'upscale :

- upload d'image,
- choix du facteur (2x / 4x),
- amélioration côté navigateur (canvas + netteté simple),
- téléchargement du résultat.

## Lancer le site pas à pas

### 1) Ouvre un terminal dans le dossier du projet
Si besoin, place-toi dans le dossier :

```bash
cd /workspace/G-nerateur-
```

### 2) Vérifie que Python 3 est installé

```bash
python3 --version
```

Tu dois voir une version (ex: `Python 3.10.x`).

### 3) Démarre un petit serveur local

```bash
python3 -m http.server 4173
```

Si tout va bien, tu verras un message du type :
`Serving HTTP on 0.0.0.0 port 4173 ...`

### 4) Ouvre le site dans ton navigateur
Va sur :

- `http://localhost:4173`

### 5) Utilise l'outil

1. Clique sur **"Dépose une image ici ou clique pour sélectionner"**.
2. Choisis une image depuis ton ordinateur.
3. Sélectionne le multiplicateur (**2x** ou **4x**).
4. Ajuste la netteté avec le curseur.
5. Clique sur **"Améliorer l'image"**.
6. Clique sur **"Télécharger le résultat"** pour récupérer l'image.

### 6) Arrêter le site
Dans le terminal où le serveur tourne, appuie sur :

- `Ctrl + C`

## Guide ultra débutant (très visuel)

Si c'est ta première fois avec un projet web local, suis exactement ce mini-checklist :

1. **Ouvre le terminal**.
2. **Copie/colle** cette commande puis Entrée :

   ```bash
   cd /workspace/G-nerateur-
   ```

3. **Copie/colle** ensuite :

   ```bash
   python3 -m http.server 4173
   ```

4. **Ne ferme pas** ce terminal (laisse-le ouvert).
5. Ouvre ton navigateur et tape : `http://localhost:4173`.
6. Sur la page :
   - clique dans la zone de dépôt,
   - choisis une image,
   - clique sur **Améliorer l'image**,
   - puis sur **Télécharger le résultat**.

### Version ultra courte (30 secondes)

```bash
cd /workspace/G-nerateur-
python3 -m http.server 4173
```

Puis ouvre `http://localhost:4173`.

## Dépannage rapide

- **`python3: command not found`** : installe Python 3 ou utilise `python` selon ton système.
- **Le port 4173 est déjà pris** : lance avec un autre port, par ex. :

  ```bash
  python3 -m http.server 8080
  ```

  puis ouvre `http://localhost:8080`.

## Note

Ce prototype ne fait **pas** d'IA serveur réelle. Tout est local et privé dans le navigateur.
