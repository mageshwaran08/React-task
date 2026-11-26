import "./Contact.css";

function Contact() {
  return (
    <div className="contact" id="contact">
      <div className="contact-image">
        <img src="/assests/contact.img.jpeg" alt="Contact" />
      </div>

      <div className="contact-content">
        <h1>CONTACT ME</h1>
        <p>
          Email: <a href="mailto:yourmail@gmail.com">mageshwaranmurugesan08@gmail.com</a>
        </p>
        <p>Location: Tamil Nadu,Trichy</p>
        <p>
          Contact:{" "}
          <a href="" target="_blank" rel="noreferrer">
            8122573581
          </a>
        </p>
        <p>
          LinkedIn:{" "}
          <a href="https://linkedin.com/" target="_blank" rel="noreferrer">
            My LinkedIn
          </a>
        </p>
      </div>
    </div>
  );
}

export default Contact;
