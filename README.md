# LossGuard by WEMA - Frontend Prototype

**LossGuard** is an advanced "Loss Prevention & Staff Manipulation Control" dashboard designed for Nigerian supermarkets. It protects revenue by detecting internal theft anomalies (e.g., fake refunds, excessive voids, inventory shrinkage) in real-time.

## 🚀 Quick Start

1.  **Install dependencies:**
    ```bash
    npm install
    ```
2.  **Run the prototype:**
    ```bash
    npm run dev
    ```
3.  **Open in browser:**
    Navigate to `http://localhost:5173`

## 🎬 Demo Script (2-3 Minutes)

**1. The Hook (Dashboard)**
*   "We are looking at **LossGuard**, powered by WEMA. This dashboard gives store owners a real-time view of internal leakage."
*   Point out the **"Revenue Protected"** KPI in Naira.
*   Show the **"Top Risk Personnel"** table to highlight staff profiling.

**2. The Problem (Simulator)**
*   *Navigate to 'Simulator' via the Sidebar.*
*   "Loss is hard to catch manually. Let's simulate a theft."
*   **Action:** Click **"Scenario: Sweethearting Refund"** (Simulates a ₦65k fake refund).
*   "The system just injected a suspicious event into the ledger."

**3. The Solution (Alerts)**
*   *Navigate to 'Risk Alerts'.*
*   "Instantly, the system flags this behavior. Here is the new High Severity alert."
*   **Action:** Click the arrow to open **Alert Detail**.

**4. The Evidence (Alert Detail)**
*   "This is the 'Wow' moment. We don't just guess; we prove."
*   Show the **Timeline** to see the sequence.
*   Show the **Evidence Tab** with the mocked CCTV link and Transaction logs.
*   **Action:** Click **"Mark Resolved"** to show the workflow closure.

**5. The Controls (Guardrails)**
*   *Navigate to 'Approval Rules'.*
*   "Finally, prevention is better than cure. Here we set the automated limits."
*   Show how you can change the **Max Refund** threshold from ₦15,000 to ₦10,000.

## 🛠 Tech Stack
*   **Framework:** React + TypeScript (Vite)
*   **State:** Zustand
*   **Styling:** Tailwind CSS
*   **Charts:** Recharts
*   **Icons:** Lucide React

## ⚠️ Notes
*   This is a **frontend-only prototype**.
*   Data is mocked and persists to `localStorage`.
*   Click **"Reset Demo Data"** in the Simulator to clear state.
