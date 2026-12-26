import { useState, useEffect, useRef } from 'react';
import { convertYamlToJson, convertJsonToYaml } from './functions';
import {
  languages,
  getTranslations,
  getDirection,
  getLanguagePath,
  resolveLanguage,
} from './lang';

const YAML_PLACEHOLDER = `name: John Doe
age: 30
hobbies:
  - Reading
  - Traveling
  - Coding
`;

const JSON_PLACEHOLDER = `{
  "name": "John Doe",
  "age": 30,
  "hobbies": ["Reading", "Traveling", "Coding"]
}`;

// Browsers can block localStorage, and limit it to about 5 MB. The app works
// without it, but an uncaught error would make React leave a blank page.
function load(key) {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}

function save(key, value) {
  try {
    // Remove first, so a value that does not fit leaves no older one behind.
    localStorage.removeItem(key);
    localStorage.setItem(key, value);
  } catch {
    // Not remembered for the next visit.
  }
}

export default function App({ pageLanguage }) {
  const [darkMode, setDarkMode] = useState(() => {
    // Load initial value from localStorage
    const saved = load('darkMode');
    return saved === 'true'; // convert string to boolean
  });

  const [language, setLanguage] = useState(() => {
    if (pageLanguage) return pageLanguage;
    const saved = load('language');
    return resolveLanguage(saved || navigator.language);
  });

  const [yamlInput, setYamlInput] = useState(() => load('yamlInput') || '');
  const [jsonInput, setJsonInput] = useState(() => load('jsonInput') || '');
  const [copied, setCopied] = useState('');
  const copyResetTimer = useRef(null);

  const t = getTranslations(language);
  const dir = getDirection(language);

  // Save dark mode to localStorage whenever it changes
  useEffect(() => {
    save('darkMode', darkMode);
  }, [darkMode]);

  // Persist the selected language and keep the document in sync with it
  useEffect(() => {
    save('language', language);
    document.documentElement.setAttribute('lang', language);
    document.documentElement.setAttribute('dir', dir);
    document.title = t.title;
  }, [language, dir, t.title]);

  // Persist the editor contents so they survive a page reload
  useEffect(() => {
    save('yamlInput', yamlInput);
  }, [yamlInput]);

  useEffect(() => {
    save('jsonInput', jsonInput);
  }, [jsonInput]);

  // Clear any pending copy-feedback timer when the component unmounts
  useEffect(() => {
    return () => {
      if (copyResetTimer.current) clearTimeout(copyResetTimer.current);
    };
  }, []);

  const changeLanguage = (code) => {
    setLanguage(code);
    // Move to the language's own URL so a reload keeps the choice.
    const path = import.meta.env.BASE_URL + getLanguagePath(code);
    history.replaceState(null, '', path);
  };

  const toJson = () => {
    try {
      setJsonInput(convertYamlToJson(yamlInput));
    } catch (err) {
      alert(`${t.yamlError}: ${err.message}`);
    }
  };

  const toYaml = () => {
    try {
      setYamlInput(convertJsonToYaml(jsonInput));
    } catch (err) {
      alert(`${t.jsonError}: ${err.message}`);
    }
  };

  const clearInputs = () => {
    setYamlInput('');
    setJsonInput('');
  };

  const copyToClipboard = async (text, which) => {
    if (!text) return;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(which);
      if (copyResetTimer.current) clearTimeout(copyResetTimer.current);
      copyResetTimer.current = setTimeout(() => setCopied(''), 1500);
    } catch {
      alert(t.copyFailed);
    }
  };

  // Handle Tab key functionality. Shift+Tab still moves focus out of the editor.
  const handleTab = (e, type) => {
    if (e.key === 'Tab' && !e.shiftKey) {
      e.preventDefault();

      const textarea = e.target;
      const start = textarea.selectionStart;
      const end = textarea.selectionEnd;

      // Insert two spaces at the cursor position
      const newText =
        textarea.value.slice(0, start) + '  ' + textarea.value.slice(end);

      // Update the appropriate input state based on the type ('yaml' or 'json')
      if (type === 'yaml') {
        setYamlInput(newText);
      } else {
        setJsonInput(newText);
      }

      // Move the cursor to the right after the inserted spaces
      requestAnimationFrame(() => {
        textarea.selectionStart = textarea.selectionEnd = start + 2;
      });
    }
  };

  return (
    <div className={darkMode ? 'app dark' : 'app'} dir={dir}>
      <main>
        <div className='toolbar'>
          <h1>{t.title}</h1>
          <label className='language-select'>
            {t.language}:{' '}
            <select
              value={language}
              onChange={(e) => changeLanguage(e.target.value)}
              aria-label={t.language}
            >
              {languages.map((l) => (
                <option key={l.code} value={l.code}>
                  {l.name}
                </option>
              ))}
            </select>
          </label>
        </div>

        <div className='textareas-container'>
          <div className='editor'>
            <div className='editor-header'>
              <span className='editor-label'>YAML</span>
              <button
                type='button'
                className='copy-btn'
                onClick={() => copyToClipboard(yamlInput, 'yaml')}
                disabled={!yamlInput}
                aria-label={`${t.copy} YAML`}
              >
                {copied === 'yaml' ? t.copied : `📋 ${t.copy}`}
              </button>
            </div>
            <textarea
              value={yamlInput}
              onChange={(e) => setYamlInput(e.target.value)}
              placeholder={YAML_PLACEHOLDER}
              onKeyDown={(e) => handleTab(e, 'yaml')}
              aria-label='YAML'
              dir='ltr'
              spellCheck='false'
            />
          </div>

          <div className='editor'>
            <div className='editor-header'>
              <span className='editor-label'>JSON</span>
              <button
                type='button'
                className='copy-btn'
                onClick={() => copyToClipboard(jsonInput, 'json')}
                disabled={!jsonInput}
                aria-label={`${t.copy} JSON`}
              >
                {copied === 'json' ? t.copied : `📋 ${t.copy}`}
              </button>
            </div>
            <textarea
              value={jsonInput}
              onChange={(e) => setJsonInput(e.target.value)}
              placeholder={JSON_PLACEHOLDER}
              onKeyDown={(e) => handleTab(e, 'json')}
              aria-label='JSON'
              dir='ltr'
              spellCheck='false'
            />
          </div>
        </div>

        <div className='button-container'>
          <button onClick={toJson}>{t.convertToJson}</button>
          <button onClick={toYaml}>{t.convertToYaml}</button>
          <button onClick={clearInputs}>❌ {t.clear}</button>
          <button onClick={() => setDarkMode(!darkMode)}>
            {darkMode ? `🌞 ${t.lightMode}` : `🌙 ${t.darkMode}`}
          </button>
        </div>
      </main>
      <footer>
        <p>
          {t.madeWith}{' '}
          <a
            href='https://github.com/doctorlai'
            target='_blank'
            rel='noopener noreferrer'
          >
            @justyy
          </a>
        </p>
        <p>
          {t.coffeePrompt}{' '}
          <a
            href='https://buymeacoffee.com/y0btg5r'
            target='_blank'
            rel='noopener noreferrer'
          >
            {t.coffee}
          </a>{' '}
          ☕
        </p>
        <p>
          {t.openSource}{' '}
          <a
            href='https://github.com/DoctorLai/yaml-json-converter'
            target='_blank'
            rel='noopener noreferrer'
          >
            GitHub
          </a>
        </p>
        <p>
          <a href={`${import.meta.env.BASE_URL}docs/`}>{t.tutorial}</a>
        </p>
        <p>
          <a
            href='https://github.com/DoctorLai/yaml-json-converter/blob/main/PRIVACY.md'
            target='_blank'
            rel='noopener noreferrer'
          >
            {t.privacyPolicy}
          </a>
        </p>
        <p className='version'>
          v{__APP_VERSION__} · {__BUILD_DATE__}
        </p>
      </footer>
    </div>
  );
}
