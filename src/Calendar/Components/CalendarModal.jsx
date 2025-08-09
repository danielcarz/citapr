// src/Calendar/Components/CalendarModal.jsx
import React from "react";
import Modal from "react-modal";
import "../../styles/COMPONENTS/CalendarModal.css";

// Ideal: mover esto a main.jsx para que se ejecute una sola vez
Modal.setAppElement("#root");

export const CalendarModal = ({ isOpen, onClose, event }) => {
  return (
    <Modal
      isOpen={isOpen}
      onRequestClose={onClose}
      shouldCloseOnOverlayClick={true}
      shouldCloseOnEsc={true}
      className="modal-content"          // contenido
      overlayClassName="modal-overlay"   // overlay
      contentLabel="Event modal"
    >
      <h1>Este es un modal</h1>
      {event && <p><strong>{event.title}</strong></p>}
      <button onClick={onClose}>Cerrar</button>
    </Modal>
  );
};
