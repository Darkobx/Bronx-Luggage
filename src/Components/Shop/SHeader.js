import bagcollect from "../../Images/SBagCollection.png";
import scss from "../../CSS/Shop.css";

export default function SHeader() {
    return (
        <div className="header">
            <img src={bagcollect} alt="Bag Collection" style={{ width: "100%", height: "100%", objectFit: "contain" }} />
            <h1 style={{ textAlign: "center", color: "#722F37", textShadow: "2px 2px 4px rgba(0, 0, 0, 0.5)", fontSize: "2rem", marginRight: "100px", }}>"Travel Without Compromise. Discover luggage crafted for every journey, designed to make a statement wherever you go."</h1>
        </div>
    );
}

