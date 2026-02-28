import "./Contact.css";

function Contact(){
    return(
        <>
        <div class="cont">
            <h2>CONTACT</h2>
            <input type="text" placeholder="Enter Username"/><br/>
            <input type="number" placeholder="Enter Ph.No"/><br/>
            <textarea class="text" placeholder="Remarks If Any"/><br/>
            <button onclick="Submit()" class=" conta">Submit</button>
        </div>
        </>
    )
}
export default Contact;