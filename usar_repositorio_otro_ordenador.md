# Usar tu repositorio de GitHub desde otro ordenador

**Repositorio:** https://github.com/eduardomejor/appweb.git

## 1. Primera vez en otro ordenador

1. Instala Git si no lo tiene instalado.
2. Mete el USB si quieres guardar el proyecto allí. También puedes guardarlo en una carpeta normal del ordenador.
3. Abre la terminal, por ejemplo **CMD** en Windows.
4. Si quieres guardarlo en el USB, por ejemplo en la unidad `E:`:

```bat
E:
cd \
```

5. Clona tu repositorio desde GitHub:

```bat
git clone https://github.com/eduardomejor/appweb.git
```

6. Entra en la carpeta que se ha creado:

```bat
cd appweb
```

7. Comprueba que está conectado a GitHub:

```bat
git remote -v
```

Debe aparecer algo así:

```text
origin  https://github.com/eduardomejor/appweb.git
```

## No hagas esto si ya clonaste el repositorio

```bat
git init
git remote add origin ...
```

Esos comandos solo se usan para conectar una carpeta nueva con un repositorio de GitHub. Con `git clone`, el repositorio ya queda conectado automáticamente.

## 2. Actualizar el repositorio cada vez

Abre la terminal dentro de la carpeta del proyecto:

```bat
cd E:\appweb
```

Después ejecuta:

```bat
git pull origin main
git add .
git commit -m "Descripción de lo que has cambiado"
git push origin main
```

## Ejemplo real

Si has añadido o cambiado archivos de tu portafolio:

```bat
git pull origin main
git add .
git commit -m "He actualizado el portafolio"
git push origin main
```

## 3. Si no ha cambiado nada en GitHub

Si solo tú usas el repositorio y no has subido cambios desde otro ordenador, puedes hacer directamente:

```bat
git add .
git commit -m "Mis cambios"
git push
```

Aun así, es recomendable hacer `git pull origin main` antes de empezar a trabajar.

## 4. Inicio de sesión en GitHub

La primera vez que hagas `git push` en ese ordenador, GitHub puede pedirte iniciar sesión.

- Si se abre una ventana del navegador, inicia sesión y acepta los permisos.
- Si te pide usuario y contraseña en la terminal:
  - **Usuario:** tu usuario de GitHub, por ejemplo `eduardomejor`
  - **Contraseña:** no uses la contraseña normal de GitHub; usa un **Personal Access Token**.

Puedes crear un token en GitHub:

`Settings` → `Developer settings` → `Personal access tokens` → `Tokens (classic)` o `Fine-grained tokens`.

Copia el token y pégalo cuando Git te pida la contraseña.

## 5. Si el USB ya tiene el proyecto

Si en el USB ya está la carpeta del proyecto y dentro hay una carpeta oculta llamada `.git`, **no la clones otra vez**.

Entra directamente en la carpeta:

```bat
cd E:\appweb
```

Y actualízala así:

```bat
git pull origin main
git add .
git commit -m "Mis cambios"
git push origin main
```

## 6. Si aparece este error en el USB

```text
fatal: detected dubious ownership in repository
```

Ejecuta una sola vez, cambiando la ruta por la tuya:

```bat
git config --global --add safe.directory "E:/appweb"
```

Después vuelve a probar:

```bat
git status
git pull origin main
git add .
git commit -m "Mis cambios"
git push origin main
```

## 7. Comandos útiles

Ver qué archivos han cambiado:

```bat
git status
```

Ver el historial de commits:

```bat
git log
```

Ver a qué repositorio está conectado:

```bat
git remote -v
```

Descargar cambios de GitHub:

```bat
git pull origin main
```

Subir cambios a GitHub:

```bat
git push origin main
```

## 8. Recordatorio rápido

Para actualizar tu repositorio desde otro ordenador:

```bat
git pull origin main
git add .
git commit -m "Mensaje claro"
git push origin main
```
