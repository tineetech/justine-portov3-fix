import { IonIcon } from '@ionic/react'
import { paperPlane } from 'ionicons/icons'
import React, { useState } from 'react'
import Swal from 'sweetalert2';
import { API_URL } from '../services/api';

const ContactSection = ({ activePage }: { activePage: string }) => {

    // CONTACT FORM
    const [form, setForm] = useState({
        name: "",
        email: "",
        message: ""
    });

    //   contact
    const [formContact, setFormContact] = useState({
        fullname: "",
        email: "",
        message: "",
    });

    const [loading, setLoading] = useState(false);

    const isValid =
        formContact.fullname.trim() !== "" &&
        formContact.email.trim() !== "" &&
        formContact.message.trim() !== "";

    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
    ) => {
        setFormContact({
            ...formContact,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!isValid || loading) return;

        try {
            setLoading(true);

            const res = await fetch(API_URL + "/contact/send", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(formContact),
            });

            const data = await res.json();

            if (!res.ok) {
                console.log(data)
                throw new Error(data.message || "Failed to send message");
            }

            Swal.fire({
                title: 'Success!',
                text: 'Pesan berhasil dikirim, terimakasih dan silakan tunggu.',
                timer: 2000,
                icon: 'success'
            })

            // Reset form
            setFormContact({
                fullname: "",
                email: "",
                message: "",
            });
        } catch (err: any) {
            alert(err.message || "Something went wrong");
        } finally {
            setLoading(false);
        }
    };
    return (
        <>
            <article className={`contact ${activePage === "contact" ? "active" : ""}`} data-page="contact">
                <header>
                    <h2 className="h2 article-title">Contact</h2>
                </header>
                <section className="mapbox" data-mapbox>
                    <figure>
                        <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d63408.55137934761!2d106.76867934633123!3d-6.6426427979836085!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e69cf4ec57c4277%3A0x166f95f4f65b3dd9!2sKec.%20Bogor%20Sel.%2C%20Kota%20Bogor%2C%20Jawa%20Barat!5e0!3m2!1sid!2sid!4v1774421760109!5m2!1sid!2sid" width={400} height={300} loading="lazy" />
                    </figure>
                </section>
                <section className="contact-form">
                    <h3 className="h3 form-title">Contact Form</h3>
                    <form className="form" onSubmit={handleSubmit}>
                        <div className="input-wrapper">
                            <input
                                type="text"
                                name="fullname"
                                className="form-input"
                                placeholder="Full name"
                                required
                                value={formContact.fullname}
                                onChange={handleChange}
                            />

                            <input
                                type="email"
                                name="email"
                                className="form-input"
                                placeholder="Email address"
                                required
                                value={formContact.email}
                                onChange={handleChange}
                            />
                        </div>

                        <textarea
                            name="message"
                            className="form-input"
                            placeholder="Your Message"
                            required
                            value={formContact.message}
                            onChange={handleChange}
                        />

                        <button
                            className="form-btn"
                            type="submit"
                            disabled={!isValid || loading}
                        >
                            <IonIcon icon={paperPlane} />
                            <span>{loading ? "Sending..." : "Send Message"}</span>
                        </button>
                    </form>
                </section>
            </article>
        </>
    )
}

export default ContactSection