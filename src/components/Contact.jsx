import React, { useEffect } from "react";
import "./Contact.css";

const Contact = () => {
  useEffect(() => {
    if (!document.getElementById("visme-form-script")) {
      const script = document.createElement("script");
      script.src =
        "https://static-bundles.visme.co/forms/vismeforms-embed.js";
      script.async = true;
      script.id = "visme-form-script";
      document.body.appendChild(script);
    }
  }, []);

  return (
    <section className="visme-contact-section">
      <h1 className="visme-heading">Contact With Me</h1>

      <div className="visme-form-wrapper">
        <div
          className="visme_d"
          data-title="Custom Contact Form"
          data-url="nmn7eop4-custom-contact-form"
          data-domain="forms"
          data-full-page="false"
          data-min-height="520px"
          data-form-id="160369"
        ></div>
      </div>
    </section>
  );
};

export default Contact;
