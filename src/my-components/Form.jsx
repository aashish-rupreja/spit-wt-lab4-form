import { useState } from "react";
function Form() {
    const [submittedData, setSubmittedData] = useState(null);

    const handleSubmit = (event) => {
        event.preventDefault();

        const name = event.target.name.value;
        const email = event.target.email.value;
        const message = event.target.message.value;

        setSubmittedData({ name, email, message });

        document.querySelector("#form-and-submitted-data-container form").reset();
    };
    return (
        <div id="form-and-submitted-data-container">
            <form onSubmit={handleSubmit}>
                <label htmlFor="name">Name:</label>
                <input type="text" name="name" id="name" />

                <label htmlFor="email">Email:</label>
                <input type="email" name="email" id="email" />

                <label htmlFor="message">Message:</label>
                <input type="text" name="message" id="message" />

                <button type="submit">Submit</button>
            </form>

            {submittedData && (
                <div id="submitted-data">
                    <h3>Submitted Data:</h3>
                    <p><strong>Name:</strong> {submittedData.name}</p>
                    <p><strong>Email:</strong> {submittedData.email}</p>
                    <p><strong>Message:</strong> {submittedData.message}</p>
                </div>
            )}
        </div>
    );
}

export default Form;