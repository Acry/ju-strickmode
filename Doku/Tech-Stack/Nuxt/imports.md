# Imports

Der Import mit ~ (wie in import Header from '~/components/Header.vue') ist Nuxt-spezifisch. In klassischen Vue-Projekten wird meist @ für das src-Verzeichnis verwendet. In Nuxt zeigt ~ (und auch @) auf das Projekt-Root und ist dort üblich. Dein Beispiel ist also typisch für Nuxt.

In Nuxt und Vue gibt es folgende Unterschiede:


~ verweist auf das Projekt-Stammverzeichnis (Root), meist identisch mit src oder dem Basisverzeichnis deines Projekts.
@ verweist standardmäßig auf das src-Verzeichnis (bei Vue CLI-Projekten) oder ebenfalls auf das Projekt-Root (bei Nuxt).
In Nuxt 3 sind ~ und @ meist gleichwertig und zeigen beide auf das Projekt-Root. In klassischen Vue-Projekten zeigt @ auf src, während ~ selten verwendet wird.

Fazit:
In Nuxt-Projekten kannst du beide meist gleich verwenden, in Vue CLI-Projekten steht @ für src.