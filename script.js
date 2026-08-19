// ================================
// SCAMSHIELD NG - VERSION 2
// ================================

function openAssistant() {
    const modal = document.getElementById("assistantModal");

    if (modal) {
        modal.style.display = "flex";
    }
}

function closeAssistant() {
    const modal = document.getElementById("assistantModal");

    if (modal) {
        modal.style.display = "none";
    }
}

function scrollToAnalyzer() {
    const analyzer = document.getElementById("analyzer");

    if (analyzer) {
        analyzer.scrollIntoView({
            behavior: "smooth"
        });
    }
}

function scrollToLearn() {
    const learn = document.getElementById("learn");

    if (learn) {
        learn.scrollIntoView({
            behavior: "smooth"
        });
    }
}


// ================================
// SCAMSHIELD AI ASSISTANT
// ================================

function askAI() {

    const questionInput = document.getElementById("questionInput");
    const response = document.getElementById("aiResponse");

    if (!questionInput || !response) {
        return;
    }

    const question = questionInput.value.trim();

    if (question === "") {
        response.style.display = "block";

        response.innerHTML = `
            <strong>🛡️ ScamShield AI</strong>
            <p>Please ask a cybersecurity question.</p>
            <p>Da fatan ka tambayi tambayar cybersecurity.</p>
        `;

        return;
    }

    const q = question.toLowerCase();

    let answer = "";


    // ================================
    // PHISHING
    // ================================

    if (
        q.includes("what is phishing") ||
        q.includes("menene phishing") ||
        q.includes("phishing")
    ) {

        if (q.includes("menene") || q.includes("hausa")) {

            answer = `
                <h3>🎣 Menene Phishing?</h3>

                <p>
                    Phishing wata hanya ce ta damfara da ake amfani
                    da ita wajen yaudarar mutum domin ya bayar da
                    bayanansa na sirri.
                </p>

                <p>
                    Mai damfara zai iya yin kamar banki, kamfani,
                    gwamnati ko wani mutum da ka sani.
                </p>

                <strong>⚠️ Misali:</strong>

                <p>
                    "An kulle account ɗinka. Danna wannan link
                    ka tabbatar da OTP ɗinka."
                </p>

                <p>
                    🚫 Kada ka bayar da OTP, PIN ko password.
                </p>
            `;

        } else {

            answer = `
                <h3>🎣 What is Phishing?</h3>

                <p>
                    Phishing is a type of online scam where criminals
                    pretend to be a trusted person or organization
                    to trick you into giving away sensitive information.
                </p>

                <p>
                    They may ask for your password, PIN, OTP,
                    bank information or ask you to click a suspicious link.
                </p>

                <strong>⚠️ Example:</strong>

                <p>
                    "Your account has been blocked. Click this link
                    and enter your OTP to restore it."
                </p>

                <p>
                    🚫 Never share your OTP, PIN or password.
                </p>
            `;
        }
    }


    // ================================
    // OTP
    // ================================

    else if (
        q.includes("what is otp") ||
        q.includes("menene otp") ||
        q.includes("otp")
    ) {

        answer = `
            <h3>🔐 OTP Safety</h3>

            <p>
                OTP means <strong>One-Time Password</strong>.
                It is a temporary security code used to verify
                an action or login.
            </p>

            <p>
                ⚠️ Never give your OTP to another person,
                even if they claim to be from your bank,
                network provider or another organization.
            </p>

            <p>
                <strong>Hausa:</strong>
                OTP lamba ce ta sirri da ake amfani da ita
                wajen tabbatar da wani aiki. Kada ka tura
                OTP ɗinka ga wani mutum.
            </p>
        `;
    }


    // ================================
    // PASSWORD / PIN
    // ================================

    else if (
        q.includes("password") ||
        q.includes("pin") ||
        q.includes("kalmar sirri") ||
        q.includes("lambar sirri")
    ) {

        answer = `
            <h3>🔑 Password & PIN Safety</h3>

            <p>
                Never share your password or PIN with anyone.
            </p>

            <ul>
                <li>Use a strong password.</li>
                <li>Don't reuse the same password everywhere.</li>
                <li>Enable two-factor authentication where available.</li>
                <li>Never send your PIN through WhatsApp or SMS.</li>
            </ul>

            <p>
                <strong>Hausa:</strong>
                Kada ka ba wani mutum password ko PIN ɗinka.
                Ka kiyaye bayanan sirrinka.
            </p>
        `;
    }


    // ================================
    // WHATSAPP
    // ================================

    else if (
        q.includes("whatsapp") ||
        q.includes("whats app")
    ) {

        answer = `
            <h3>📱 Protect Your WhatsApp</h3>

            <p>
                To protect your WhatsApp account:
            </p>

            <ul>
                <li>Enable Two-Step Verification.</li>
                <li>Never share your WhatsApp verification code.</li>
                <li>Don't click suspicious links.</li>
                <li>Check linked devices regularly.</li>
                <li>Be careful with unknown contacts.</li>
            </ul>

            <p>
                <strong>Hausa:</strong>
                Kunna Two-Step Verification kuma kada ka
                ba kowa lambar tabbatar da WhatsApp ɗinka.
            </p>
        `;
    }


    // ================================
    // FAKE LINKS
    // ================================

    else if (
        q.includes("fake link") ||
        q.includes("suspicious link") ||
        q.includes("bogi") ||
        q.includes("link na bogi") ||
        q.includes("link")
    ) {

        answer = `
            <h3>🔗 Suspicious Links</h3>

            <p>
                Be careful with links that:
            </p>

            <ul>
                <li>Promise unexpected money or prizes.</li>
                <li>Create urgency or fear.</li>
                <li>Ask for your OTP or password.</li>
                <li>Use strange or misspelled website addresses.</li>
                <li>Come from unknown people.</li>
            </ul>

            <p>
                <strong>Hausa:</strong>
                Kada ka danna link wanda ba ka tabbatar
                da asalinsa ba, musamman idan yana neman
                OTP, PIN ko password.
            </p>
        `;
    }


    // ================================
    // SCAM
    // ================================

    else if (
        q.includes("scam") ||
        q.includes("fraud") ||
        q.includes("zamba") ||
        q.includes("damfara")
    ) {

        answer = `
            <h3>🛡️ Scam Safety</h3>

            <p>
                If you suspect a scam, don't send money,
                don't share your OTP or PIN, and don't click
                suspicious links.
            </p>

            <p>
                Verify the information through the organization's
                official website, application or customer-support
                channel.
            </p>

            <p>
                <strong>Hausa:</strong>
                Idan kana zargin damfara, kada ka tura kuɗi,
                OTP, PIN ko password. Ka tabbatar da bayanin
                ta hanyar official channel.
            </p>
        `;
    }


    // ================================
    // GENERAL CYBERSECURITY
    // ================================

    else if (
        q.includes("cybersecurity") ||
        q.includes("cyber security") ||
        q.includes("tsaro")
    ) {

        answer = `
            <h3>🛡️ Cybersecurity</h3>

            <p>
                Cybersecurity is the practice of protecting
                computers, phones, networks, accounts and
                information from unauthorized access and attacks.
            </p>

            <p>
                Important habits include:
            </p>

            <ul>
                <li>Use strong passwords.</li>
                <li>Enable two-factor authentication.</li>
                <li>Keep your software updated.</li>
                <li>Avoid suspicious links and attachments.</li>
                <li>Never share OTPs or PINs.</li>
            </ul>

            <p>
                <strong>Hausa:</strong>
                Cybersecurity shi ne kare wayoyi, computers,
                accounts, networks da bayanai daga hare-haren
                yanar gizo.
            </p>
        `;
    }


    // ================================
    // UNKNOWN QUESTION
    // ================================

    else {

        answer = `
            <h3>🛡️ ScamShield AI</h3>

            <p>
                I don't have a specific answer for that question
                in my current knowledge base yet.
            </p>

            <p>
                Try asking me:
            </p>

            <ul>
                <li>What is phishing?</li>
                <li>What is OTP?</li>
                <li>How do I protect my WhatsApp?</li>
                <li>How can I identify a fake link?</li>
                <li>What is cybersecurity?</li>
                <li>Menene phishing?</li>
                <li>Yaya zan kare WhatsApp dina?</li>
            </ul>

            <p>
                🚀 More ScamShield AI knowledge will be added
                in the next version.
            </p>
        `;
    }


    response.style.display = "block";

    response.innerHTML = `
        <div>
            ${answer}
        </div>
    `;
}


// ================================
// SCAM MESSAGE ANALYZER
// ================================

function analyzeMessage() {

    const input = document.getElementById("messageInput");
    const result = document.getElementById("analysisResult");

    if (!input || !result) {
        return;
    }

    const originalMessage = input.value.trim();

    if (originalMessage === "") {

        result.style.display = "block";

        result.innerHTML =
            "<p>Please paste a message first.</p>" +
            "<p>Da fatan ka saka saƙo kafin ka bincika shi.</p>";

        return;
    }

    const message = originalMessage.toLowerCase();


    // ================================
    // ENGLISH SCAM INDICATORS
    // ================================

    const englishIndicators = [
        "otp",
        "password",
        "pin",
        "urgent",
        "click",
        "click this link",
        "click the link",
        "winner",
        "congratulations",
        "bvn",
        "account blocked",
        "account suspended",
        "verify your account",
        "send money",
        "transfer money",
        "claim",
        "prize",
        "free money",
        "you have won",
        "bank details",
        "send your details"
    ];


    // ================================
    // HAUSA SCAM INDICATORS
    // ================================

    const hausaIndicators = [
        "otp",
        "password",
        "pin",
        "lambar sirri",
        "kalmar sirri",
        "lambar otp",
        "lambar pin",

        "tura otp",
        "tura pin",
        "tura password",
        "aika otp",
        "aiko otp",

        "danna link",
        "danna wannan link",
        "danna wannan hanyar",
        "danna nan",

        "kyauta",
        "kyautar",
        "kyautar kudi",
        "kyautar kuɗi",

        "ka ci nasara",
        "kin ci nasara",
        "na ci nasara",
        "an ci nasara",

        "an ce",
        "an gaya maka",
        "an gaya miki",

        "tura kudi",
        "tura kuɗi",
        "aika kudi",
        "aika kuɗi",

        "asusun ka",
        "asusun ki",
        "account dinka",
        "account dinki",

        "an kulle account",
        "an dakatar da account",
        "tabbatar da account",

        "karbi kudin",
        "karɓi kuɗin",
        "domin karba",
        "domin karɓa",

        "lambar wayarka",
        "bayananka",
        "bayanan sirri"
    ];


    let englishWarnings = [];
    let hausaWarnings = [];


    // ================================
    // CHECK ENGLISH
    // ================================

    englishIndicators.forEach(function(word) {

        if (message.includes(word)) {
            englishWarnings.push(word);
        }

    });


    // ================================
    // CHECK HAUSA
    // ================================

    hausaIndicators.forEach(function(word) {

        if (message.includes(word)) {
            hausaWarnings.push(word);
        }

    });


    // Remove duplicates

    englishWarnings = [...new Set(englishWarnings)];
    hausaWarnings = [...new Set(hausaWarnings)];


    const allWarnings = [
        ...new Set([
            ...englishWarnings,
            ...hausaWarnings
        ])
    ];


    result.style.display = "block";


    // ================================
    // HIGH RISK SCAM
    // ================================

    if (allWarnings.length >= 2) {

        const isMostlyHausa =
            hausaWarnings.length >= englishWarnings.length;


        if (isMostlyHausa) {

            result.innerHTML = `

                <h3>⚠️ Gargadin Zamba</h3>

                <p>
                    Wannan saƙon yana ɗauke da alamomin da ake
                    yawan samu a saƙonnin damfara.
                </p>

                <p>
                    <strong>Abubuwan da aka gano:</strong>
                    ${allWarnings.map(escapeHTML).join(", ")}
                </p>

                <p>
                    🚫 Kada ka tura
                    <strong>OTP, PIN, password ko bayanan sirri.</strong>
                </p>

                <p>
                    🔗 Kada ka danna link wanda ba ka tabbatar
                    da asalinsa ba.
                </p>

                <p>
                    🏦 Idan saƙon ya shafi banki ko kuɗi,
                    tabbatar da shi ta official channel.
                </p>

            `;

        } else {

            result.innerHTML = `

                <h3>⚠️ Possible Scam Warning</h3>

                <p>
                    This message contains several common
                    warning signs associated with scams.
                </p>

                <p>
                    <strong>Detected indicators:</strong>
                    ${allWarnings.map(escapeHTML).join(", ")}
                </p>

                <p>
                    🚫 Do not share your
                    <strong>password, PIN or OTP.</strong>
                </p>

                <p>
                    🔗 Avoid clicking suspicious links.
                </p>

                <p>
                    🏦 Verify the request through the official
                    channel of the bank or organization.
                </p>

            `;
        }

    }


    // ================================
    // ONE WARNING
    // ================================

    else if (allWarnings.length === 1) {

        result.innerHTML = `

            <h3>⚠️ Be Careful / Yi Hattara</h3>

            <p>
                We detected one potentially suspicious
                indicator:
            </p>

            <p>
                <strong>
                    ${escapeHTML(allWarnings[0])}
                </strong>
            </p>

            <p>
                This alone does NOT prove that the message
                is a scam. Verify the message before taking
                any action.
            </p>

            <p>
                Kada ka bayar da OTP, PIN ko password.
            </p>

        `;

    }


    // ================================
    // NO WARNING
    // ================================

    else {

        result.innerHTML = `

            <h3>ℹ️ No Obvious Warning Pattern Detected</h3>

            <p>
                ScamShield NG did not detect common scam
                indicators in this message.
            </p>

            <p>
                Wannan ba yana nufin saƙon tabbas lafiya yake ba.
                Wasu damfara ba sa amfani da kalmomin da wannan
                analyzer yake nema.
            </p>

            <p>
                Always verify unexpected requests through
                trusted official channels.
            </p>

        `;

    }

}

// ================================
// CYBER QUIZ
// ================================

function showComingSoon() {

    alert(
        "Cyber Quiz will be added in the next version of ScamShield NG."
    );

}


// ================================
// SECURITY
// ================================

function escapeHTML(text) {

    const div = document.createElement("div");

    div.textContent = text;

    return div.innerHTML;
}


// ================================
// CLOSE MODAL
// ================================

window.addEventListener("click", function(event) {

    const modal = document.getElementById("assistantModal");

    if (event.target === modal) {
        closeAssistant();
    }

});