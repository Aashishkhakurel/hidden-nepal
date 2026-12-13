document.addEventListener('DOMContentLoaded', () => {
    // 1. Language Switcher Logic
    const languageSelector = document.getElementById('language-selector');
    const langEnElements = document.querySelectorAll('.lang-en');
    const langNeElements = document.querySelectorAll('.lang-ne');

    function updateLanguageDisplay(lang) {
        if (lang === 'en') {
            langEnElements.forEach(el => el.style.display = '');
            langNeElements.forEach(el => el.style.display = 'none');
        } else if (lang === 'ne') {
            langEnElements.forEach(el => el.style.display = 'none');
            langNeElements.forEach(el => el.style.display = '');
        }
    }

    // Initial setup if dropdown is pre-selected
    if (languageSelector) {
        updateLanguageDisplay(languageSelector.value);
    }

    if (languageSelector) {
        languageSelector.addEventListener('change', (e) => {
            updateLanguageDisplay(e.target.value);

            // if voice input is reset to placeholder, we must re-evaluate its display
            resetVoiceUIPlaceholder(e.target.value);
        });
    }

    // 2. Voice Input Feature using Web Speech API
    const voiceBtn = document.getElementById('voice-btn');
    const voiceInputBox = document.getElementById('voice-input');

    // Maintain the placeholder HTML so we can restore it on error/empty
    const placeholderHTML = `
        <p class="lang-en placeholder">Tap the microphone and speak in Nepali</p>
        <p class="lang-ne placeholder" style="display:none">माइक्रोफोन थिच्नुहोस् र नेपालीमा बोल्नुहोस्</p>
    `;

    function resetVoiceUIPlaceholder(currentLang) {
        if (!voiceInputBox.classList.contains('active') && !voiceInputBox.classList.contains('listening')) {
            // We only refresh if it's showing the placeholder/error
            if (voiceInputBox.innerHTML.includes('placeholder') || voiceInputBox.innerHTML.includes('red')) {
                voiceInputBox.innerHTML = placeholderHTML;
                updateLanguageDisplay(currentLang);
            }
        }
    }

    // Check if browser supports speech recognition
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;

    if (SpeechRecognition && voiceBtn && voiceInputBox) {
        let recognition = null;

        voiceBtn.addEventListener('click', () => {
            // Stop any ongoing recognition before starting a new one
            if (recognition) {
                try { recognition.abort(); } catch(e) {}
            }
            
            recognition = new SpeechRecognition();
            // Set language dynamically depending on the selected language
            const currentLang = languageSelector.value;
            recognition.lang = currentLang === 'ne' ? 'ne-NP' : 'en-US';
            recognition.continuous = false;
            recognition.interimResults = true;

            recognition.onstart = () => {
                // Update UI to show listening state
                voiceBtn.classList.add('listening');
                voiceInputBox.classList.add('listening');
                voiceInputBox.classList.remove('active');
                
                const listeningText = currentLang === 'ne' ? '<p class="lang-ne" style="color:var(--primary-green); font-weight:500;">सुन्दैछ...</p>' : '<p class="lang-en" style="color:var(--primary-green); font-weight:500;">Listening...</p>';
                voiceInputBox.innerHTML = listeningText;
            };

            recognition.onresult = (event) => {
                let interimTranscript = '';
                let finalTranscript = '';

                for (let i = event.resultIndex; i < event.results.length; ++i) {
                    if (event.results[i].isFinal) {
                        finalTranscript += event.results[i][0].transcript;
                    } else {
                        interimTranscript += event.results[i][0].transcript;
                    }
                }
                
                const transcript = finalTranscript || interimTranscript;
                
                if (transcript) {
                    voiceInputBox.classList.remove('listening');
                    voiceInputBox.classList.add('active');
                    voiceInputBox.innerHTML = `<p style="color: var(--dark-text); font-weight: 500;">${transcript}</p>`;
                    
                    if (finalTranscript) {
                        translateAndSpeak(finalTranscript, languageSelector.value);
                    }
                }
            };

            async function translateAndSpeak(text, langMode) {
                const fromLang = langMode === 'ne' ? 'ne' : 'en';
                const toLang = langMode === 'ne' ? 'en' : 'ne';
                
                try {
                    const currentHTML = voiceInputBox.innerHTML;
                    const translatingText = langMode === 'ne' ? 'अनुवाद गर्दैछ...' : 'Translating...';
                    voiceInputBox.innerHTML = `${currentHTML}<p style="color: var(--primary-orange); font-size: 0.85rem; margin-top: 5px;"><i class="fas fa-spinner fa-spin" style="margin-right:5px;"></i>${translatingText}</p>`;
                    
                    const response = await fetch(`https://translate.googleapis.com/translate_a/single?client=gtx&sl=${fromLang}&tl=${toLang}&dt=t&q=${encodeURIComponent(text)}`);
                    const data = await response.json();
                    
                    if (data && data[0]) {
                        const translatedText = data[0].map(item => item[0]).join('');
                        const youText = langMode === 'ne' ? 'तपाईं' : 'You';
                        
                        // Escaping text for inline onclick
                        const escapedText = translatedText.replace(/'/g, "\\'").replace(/"/g, '&quot;');
                        
                        voiceInputBox.innerHTML = `
                            <div style="text-align: left; width: 100%;">
                                <p style="color: #666; font-size: 0.85rem; margin-bottom: 4px;">${youText}: ${text}</p>
                                <p style="color: var(--primary-green); font-weight: 600; font-size: 1.1rem; display: flex; align-items: center; gap: 8px;">
                                    <i class="fas fa-volume-up" style="cursor:pointer;" onclick="window.speakText('${escapedText}', '${toLang}')" title="Play Audio"></i> 
                                    ${translatedText}
                                </p>
                            </div>
                        `;
                        
                        window.speakText(translatedText, toLang);
                    } else {
                        throw new Error("Empty or malformed translation from Google Translate");
                    }
                } catch (error) {
                    console.error("Translation fail", error);
                    const errorMsg = langMode === 'ne' ? 'अनुवाद असफल भयो' : 'Translation failed';
                    voiceInputBox.innerHTML += `<p style="color: red; font-size: 0.85rem;">${errorMsg}</p>`;
                }
            }

            window.speakText = function(text, lang) {
                if ('speechSynthesis' in window) {
                    window.speechSynthesis.cancel();
                    const utterance = new SpeechSynthesisUtterance(text);
                    utterance.lang = lang === 'ne' ? 'hi-IN' : 'en-US';
                    utterance.volume = 1.0;
                    utterance.rate = 0.9;
                    
                    const playVoice = () => {
                        const voices = window.speechSynthesis.getVoices();
                        if (voices.length > 0) {
                            let selectedVoice = null;
                            if (lang === 'ne') {
                                selectedVoice = voices.find(v => v.lang.includes('ne')) || voices.find(v => v.lang.includes('hi'));
                            } else {
                                selectedVoice = voices.find(v => v.lang.includes('en'));
                            }
                            if (selectedVoice) {
                                utterance.voice = selectedVoice;
                            }
                        }
                        window.speechSynthesis.speak(utterance);
                    };

                    if (window.speechSynthesis.getVoices().length === 0) {
                        window.speechSynthesis.onvoiceschanged = playVoice;
                        // Execute fallback immediately if event takes too long
                        window.speechSynthesis.speak(utterance);
                    } else {
                        playVoice();
                    }
                }
            };

            recognition.onerror = (event) => {
                console.error('Speech recognition error', event.error);
                resetVoiceUI();
                
                let errorMsgEn = 'Error occurred in recognition: ' + event.error;
                let errorMsgNe = 'आवाज पहिचानमा त्रुटि: ' + event.error;
                
                if (event.error === 'not-allowed') {
                    errorMsgEn = 'Microphone access denied. Please allow microphone access.';
                    errorMsgNe = 'माइक्रोफोन पहुँच अस्वीकार गरियो। कृपया अनुमति दिनुहोस्।';
                }
                voiceInputBox.innerHTML = currentLang === 'ne' ? `<p style="color: red;">${errorMsgNe}</p>` : `<p style="color: red;">${errorMsgEn}</p>`;
            };

            recognition.onnomatch = (event) => {
                resetVoiceUI();
                voiceInputBox.innerHTML = currentLang === 'ne' ? `<p style="color: orange;">कुनै आवाज पहिचान भएन।</p>` : `<p style="color: orange;">No voice recognized.</p>`;
            };

            recognition.onend = () => {
                resetVoiceUI();
                // If the box still says listening, it ended without results
                if(voiceInputBox.innerHTML.includes('Listening...') || voiceInputBox.innerHTML.includes('सुन्दैछ...')) {
                    resetVoiceUIPlaceholder(languageSelector.value);
                }
            };
            
            try {
                recognition.start();
            } catch (e) {
                console.warn("Recognition start error:", e);
            }
        });

        function resetVoiceUI() {
            voiceBtn.classList.remove('listening');
            voiceInputBox.classList.remove('listening');
        }
    } else if (voiceInputBox) {
        voiceInputBox.innerHTML = '<p class="lang-en" style="color: red;">Browser does not support Speech Recognition.</p><p class="lang-ne" style="color: red; display:none;">तपाईंको ब्राउजरले आवाज पहिचान समर्थन गर्दैन।</p>';
        if (languageSelector) {
            updateLanguageDisplay(languageSelector.value);
        }
    }
});
