import "./ThemeSwitch.css";
import {useEffect, useRef, useState} from 'react';
import {FontAwesomeIcon} from '@fortawesome/react-fontawesome';
import {faCheck, faDesktop, faMoon, faSun} from '@fortawesome/free-solid-svg-icons';

type Preference = 'system' | 'light' | 'dark';
const storageKey = 'portfolio-theme';
const parsePreference = (value: string | null | undefined): Preference =>
    value === 'light' || value === 'dark' ? value : 'system';

function ThemeSwitch() {
    const [preference, setPreference] = useState<Preference>(() =>
        parsePreference(document.documentElement.dataset.themePreference));

    const control = useRef<HTMLDetailsElement>(null);

    useEffect(() => {
        const system = window.matchMedia('(prefers-color-scheme: dark)');
        const apply = () => {
            document.documentElement.dataset.themePreference = preference;
            document.documentElement.dataset.bsTheme = preference === 'system'
                ? (system.matches ? 'dark' : 'light') : preference;
        };
        const syncStorage = (event: StorageEvent) => {
            if (event.key === storageKey || event.key === null) {
                setPreference(parsePreference(event.newValue));
            }
        };
        apply();
        system.addEventListener('change', apply);
        window.addEventListener('storage', syncStorage);
        return () => {
            system.removeEventListener('change', apply);
            window.removeEventListener('storage', syncStorage);
        };
    }, [preference]);

    useEffect(() => {
        const dismiss = (event: PointerEvent) => {
            if (event.target instanceof Node && !control.current?.contains(event.target)) {
                control.current?.removeAttribute('open');
            }
        };
        const escape = (event: KeyboardEvent) => {
            if (event.key === 'Escape' && control.current?.open) {
                control.current.open = false;
                control.current.querySelector('summary')?.focus();
            }
        };
        document.addEventListener('pointerdown', dismiss);
        document.addEventListener('keydown', escape);
        return () => {
            document.removeEventListener('pointerdown', dismiss);
            document.removeEventListener('keydown', escape);
        };
    }, []);

    const options = [
        {value: 'light', label: 'Light', icon: faSun},
        {value: 'dark', label: 'Dark', icon: faMoon},
        {value: 'system', label: 'Use device settings', icon: faDesktop},
    ] as const;
    const currentIcon = options.find(option => option.value === preference)!.icon;

    return (
        <details className="theme-control" ref={control} onBlur={event => {
            if (!event.currentTarget.contains(event.relatedTarget)) {
                event.currentTarget.open = false;
            }
        }}>
            <summary className="theme-trigger" aria-label="Color theme" title="Color theme">
                <FontAwesomeIcon icon={currentIcon} aria-hidden="true"/>
            </summary>
            <fieldset className="theme-panel">
                <legend className="visually-hidden">Color theme</legend>
                <p className="theme-panel__heading" aria-hidden="true">Appearance</p>
                {options.map(option => (
                    <label className="theme-option" key={option.value}>
                        <input type="radio" name="color-theme" value={option.value}
                               checked={preference === option.value}
                               onChange={() => {
                                   setPreference(option.value);
                                   try {
                                       if (option.value === 'system') localStorage.removeItem(storageKey);
                                       else localStorage.setItem(storageKey, option.value);
                                   } catch { /* Theme changes still work when storage is unavailable. */ }
                               }}/>
                        <FontAwesomeIcon icon={option.icon} className="theme-option__icon" aria-hidden="true"/>
                        <span>{option.label}</span>
                        <FontAwesomeIcon icon={faCheck} className="theme-option__check" aria-hidden="true"/>
                    </label>
                ))}
            </fieldset>
        </details>
    );
}

export default ThemeSwitch;
