import { getLocales } from 'expo-localization';
import { I18n } from 'i18n-js';

const i18n = new I18n({
    en: {
        common: {
            logout: "Logout",
            cancel: "Cancel",
            delete: "Delete",
            confirm: "Confirm",
            warning: "Warning"
        },
        navigation: {
            people: "People",
            profile: "Profile",
            peopleManager: "People Manager"
        },
        profile: {
            title: "User Profile",
            username: "Username",
            password: "Password"
        },
        people: {
            addPerson: "Add Person",
            deleteConfirmation: "Are you sure you want to delete this person?",
            listTitle: "People List"
        }
    },
    es: {
        common: {
            logout: "Cerrar Sesión",
            cancel: "Cancelar",
            delete: "Eliminar",
            confirm: "Confirmar",
            warning: "Advertencia"
        },
        navigation: {
            people: "Personas",
            profile: "Perfil",
            peopleManager: "Gestor de Personas"
        },
        profile: {
            title: "Perfil de Usuario",
            username: "Usuario",
            password: "Contraseña"
        },
        people: {
            addPerson: "Agregar Persona",
            deleteConfirmation: "¿Estás seguro de que deseas eliminar a esta persona?",
            listTitle: "Lista de Personas"
        }
    }
});

// Set the locale once at the beginning of your app.
i18n.locale = getLocales()[0].languageCode ?? 'en';

// When a translation isn't found in the current locale, fall back to the default locale.
i18n.enableFallback = true;

export default i18n;
