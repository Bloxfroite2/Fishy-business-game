# 🎣 Fishy Business (v4)

A 2D side-scrolling fishing, survival, and multiplayer ocean adventure built in HTML5 Canvas, JavaScript, and Node.js WebSockets.

Sail across **20 increasingly dangerous islands**—from the bright turquoise waters of *Sunny Shallows* to the storm-lit depths of *The Bermuda Triangle*—to catch 9 distinct species, complete Harbor Dock quests, upgrade your boat, and survive ambushing predators!

🌐 **Play Live in Browser (Singleplayer & Multiplayer):** [https://onrender.com](https://onrender.com)

---

## ✨ Features

- **20 Handcrafted Islands + Final Boss:** Progress through 20 unique islands (50 fish per island) with shifting weather, lighting, and landmarks before facing *The Legend of the Triangle*.
- **9 Fish & Predator Species:** Catch Minnows, Snappers, Marlins, Catfish, Barracudas, Sharks, roaming Piranhas, Alligators, and Boss Spawns—each with custom reel resistance and behavior.
- **Limb & Survival System:** Predators can ambush your boat or rip off arms and legs (affecting reel speed and dodge cooldown). Regenerate HP out of combat or visit the dock for prosthetic surgery!
- **Harbor Dock, Quests & Upgrade Shop:**
  - Sail to the dock on the left side of any island to accept quests (**`E`**) and claim rewards.
  - Earn Gold Doubloons from catches and spend them at the Shipyard & Tackle Shop (**`B`**) on **Reinforced Hulls**, **Carbon Power Reels**, **Twin Outboard Motors**, and **Prosthetic Limbs**.
- **Singleplayer & Live Multiplayer:** Toggle between offline Singleplayer or online Multiplayer (`wss://://onrender.com`) to see other players' boats, hooks, and live catch announcements in real time.
- **Cross-Platform Ready:** Includes procedural Web Audio sound effects, automatic `localStorage` saving, on-screen touch controls for phones/tablets, and native Linux `.deb` / `.AppImage` packaging.

---

## 🎮 Controls

| Action | Keyboard | Mobile / Touch |
| :--- | :--- | :--- |
| **Sail Boat Left / Right** | `A` / `D` or `◀` / `▶` | On-screen `◀` / `▶` buttons |
| **Raise / Lower Hook** | `W` / `S` or `▲` / `▼` | On-screen `▲` / `▼` buttons |
| **Reel In Catch** | Mash `Space` | Tap `REEL` button |
| **Dodge Predator Lunge** | `Shift` | Tap `DODGE` button |
| **Accept / Turn In Dock Quest** | `E` (at Harbor Dock) | Tap `QUEST` button |
| **Open Shipyard Upgrade Shop** | `B` (at Harbor Dock) | Tap `SHOP` button |

---

## 🚀 Running the Server Locally

1. Clone this repository and install dependencies:
   ```bash
   git clone https://github.com
   cd fishy-business-server
   npm install
   ```
2. Start the HTTP + WebSocket server:
   ```bash
   npm start
   ```
3. Open `http://localhost:8080` in your browser (and connect to `ws://localhost:8080` in Multiplayer mode).

---

## 🐧 Linux Desktop Installation (`.deb` / `.AppImage`)

- **Debian / Ubuntu / Zorin OS (`.deb`):**
  ```bash
  sudo apt install ./fishy-business_4.0.0_all.deb
  ```
- **Portable `.AppImage`:**
  ```bash
  chmod +x Fishy-Business-v4-x86_64.AppImage
  ./Fishy-Business-v4-x86_64.AppImage
  ```

---

## 🛠️ Built With

- **Frontend:** HTML5 Canvas, Vanilla JavaScript, CSS3, Web Audio API
- **Backend / Multiplayer:** Node.js, `ws` (WebSockets)
- **Hosting & Packaging:** Render, Debian `dpkg-deb`, AppImage
- 
