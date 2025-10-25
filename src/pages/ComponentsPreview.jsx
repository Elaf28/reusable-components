import React, { useState } from "react";
import Button from "../components/Button/Button";
import InputField from "../components/InputField/InputField";
import Card from "../components/Card/Card";
import Modal from "../components/Modal/Modal";
import Alert from "../components/Alert/Alert";
import "./ComponentsPreview.css"; 
import { TbCards } from "react-icons/tb";
import { HiBellAlert } from "react-icons/hi2";
import { TbCircuitPushbutton } from "react-icons/tb";
import { FcMultipleInputs } from "react-icons/fc";
import { BiSolidMessageAltDetail } from "react-icons/bi";
import image from"../assets/img.jpg"
export default function ComponentsPreview() {
    const [showModal, setShowModal] = useState(false);
    // const [input, setInput] = useState("");
    const [alert, setAlert] = useState(null);
    const [formInputs, setFormInputs] = useState({
        name: "",
        age: ""
    });
    

    return (
        <div className="preview-container">
        <h2 className="preview-title">Reusable Components Factory</h2>

        {/* Buttons Section */}
        <section className="preview-section">
            <h3 style={{fontSize:"30px" ,display:"flex",alignContent:"center"}}><TbCircuitPushbutton style={{marginRight:"10px"}}/> Buttons</h3>
            <div className="preview-content">
            <Button variant="primary">Primary</Button>
            <Button variant="dark">dark</Button>
            <Button variant="danger">Danger</Button>
            <Button variant="secondary">Secondary</Button>
            <Button variant="success">success</Button>
            </div>
        </section>

        {/* Input Section */}
        <section className="preview-section">
        <h3 style={{ fontSize: "30px", display: "flex", alignItems: "center" }}>
            <FcMultipleInputs style={{ marginRight: "10px" }} /> Input Field
        </h3>
        <div className="preview-content">
            <InputField
            label="Your Name"
            placeholder="Enter your name"
            value={formInputs.name}
            onChange={(e) => setFormInputs({ ...formInputs, name: e.target.value })}
            required
            success={formInputs.name.length >= 3}
            error={formInputs.name.length > 0 && formInputs.name.length < 3 ? "Please enter at least 3 characters." : ""}
            />

            <InputField
            label="Age"
            placeholder="Enter your age"
            value={formInputs.age}
            onChange={(e) => setFormInputs({ ...formInputs, age: e.target.value })}
            required
            success={formInputs.age > 18}
            error={formInputs.age && formInputs.age < 18 ? "You must be at least 18 years old." : ""}
            />
        </div>
        </section>


        {/*  Card Section  */}
        <section className="preview-section">
        <h3 style={{ fontSize: "30px", display: "flex", alignItems: "center" }}>
            <TbCards style={{ marginRight: "10px" }} /> Card
        </h3>

        <div className="preview-content">
            <Card
            image={image}
            title="Reusable UI Components"
            description="Build once, use everywhere! This card component is fully reusable — just change its props to fit any context."
            >
            <Button size="sm" variant="primary">
                Learn More
            </Button>
            </Card>
        </div>
        </section>


        {/*  Modal Section  */}
        <section className="preview-section">
            <h3 style={{fontSize:"30px" ,display:"flex",alignContent:"center"}}><BiSolidMessageAltDetail style={{marginRight:"10px"}}/>Modal</h3>
            <div className="preview-content">
            <Button onClick={() => setShowModal(true)}>Open Modal</Button>
            <Modal
                isOpen={showModal}
                onClose={() => setShowModal(false)}
                title="Reusable Modal"
            >
                <p>This is a reusable modal component.</p>
                <Button variant="danger" onClick={() => setShowModal(false)}>
                Close
                </Button>
            </Modal>
            </div>
        </section>

        {/* Alert Section */}
        <section className="preview-section">
            <h3 style={{ fontSize: "30px", display: "flex", alignItems: "center" }}>
                <HiBellAlert style={{ marginRight: "10px" }} /> Alert / Toast
            </h3>

            <div className="preview-content">
                <Button variant="success" onClick={() => setAlert("success")}>Show Success</Button>
                <Button variant="danger" onClick={() => setAlert("error")}>Show Error</Button>
                <Button variant="primary" onClick={() => setAlert("info")}>Show Info</Button>
            </div>

            <div style={{ marginTop: "15px" }}>
                {alert === "success" && (
                <Alert type="success" message="Operation successful!" />
                )}
                {alert === "error" && (
                <Alert type="error" message="Something went wrong!" />
                )}
                {alert === "info" && (
                <Alert type="info" message="This is an informational message." />
                )}
            </div>
        </section>

        </div>
    );
}
