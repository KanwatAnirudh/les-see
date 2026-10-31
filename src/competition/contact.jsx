import React from "react";

const contact = () => {
    return (
        <main >

            <section className="flex p-20">
                <section className="p-1">
                    <div className=" justify-center text-white">Wanna build something together ?</div>
                    <div>What's your name ?</div>
                    <textarea>Anirudh</textarea>
                    <div>What's your E-mail?</div>
                    <textarea>example.com</textarea>
                    <div>What's the name of your organisation?</div>
                    <textarea>Company</textarea>
                    <div>What services are you looking for ?</div>
                    <textarea>Web develeopment ,Web design</textarea>
                    <div>You message ..</div>
                    <textarea>Hello!!!</textarea>

                </section>



                <section className="p-1">
                    <div>Conatact details </div>
                    <div>kanwatanirudh@gmail.com</div>
                    <div>+91 8233881373</div>

                    <div>Socials</div>
                    <a href="https://www.linkedin.com/in/anirudh-kanwat-12822832a?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app">LinkedIn</a>
                    <br></br>
                    <a href="https://github.com/KanwatAnirudh">GitHub</a>
                </section>
            </section>
            <div className="justify-center l-10 top-0">SEND IT !!</div>
        </main>
    )
}
export default contact;