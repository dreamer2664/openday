// Static-edition launcher. Original code, MIT.
// It opens one local HTML and exits. No HTTP listener, network or tunnel.
package main

import (
	"bytes"
	"errors"
	"fmt"
	"net/url"
	"os"
	"path/filepath"
	"strings"
)

const htmlName = "Cartolina_Casardi_PC_e_Telefono.html"

// fileURI preserves Unicode, spaces, #, %, & and drive/UNC paths as file URLs.
// It does not issue any network request or invoke a command-line interpreter.
func fileURI(path string) string {
	path = strings.ReplaceAll(path, `\`, "/")
	u := url.URL{Scheme: "file"}
	if strings.HasPrefix(path, "//") {
		split := strings.SplitN(strings.TrimPrefix(path, "//"), "/", 2)
		u.Host = split[0]
		if len(split) == 2 {
			u.Path = "/" + split[1]
		}
	} else {
		if len(path) > 1 && path[1] == ':' {
			path = "/" + path
		}
		u.Path = path
	}
	return u.String()
}

func localHTML(executable string) (string, error) {
	absolute, err := filepath.Abs(executable)
	if err != nil {
		return "", fmt.Errorf("Percorso del programma non disponibile: %w", err)
	}
	path := filepath.Join(filepath.Dir(absolute), htmlName)
	info, err := os.Stat(path)
	if err != nil || !info.Mode().IsRegular() {
		return "", errors.New("Non trovo il file HTML completo accanto al programma. Estrai tutto lo ZIP in una cartella, poi apri di nuovo questo avvio oppure direttamente " + htmlName + ".")
	}
	if info.Size() < 1 || info.Size() > 40*1024*1024 {
		return "", errors.New("Il file HTML è vuoto o non corrisponde alla consegna. Ripristina il pacchetto completo.")
	}
	body, err := os.ReadFile(path)
	if err != nil {
		return "", fmt.Errorf("Impossibile leggere il file HTML: %w", err)
	}
	if !bytes.Contains(body, []byte(`id="static-qr-box"`)) || !bytes.Contains(body, []byte("CasardiStaticQR")) || !bytes.Contains(body, []byte("CASARDI_STATIC_CONFIG")) {
		return "", errors.New("Questo HTML non è l’edizione QR senza tunnel. Mantieni insieme l’avvio e il file HTML della stessa consegna.")
	}
	return fileURI(path), nil
}

func launch(executable string, open func(string) error) error {
	uri, err := localHTML(executable)
	if err != nil {
		return err
	}
	if err = open(uri); err != nil {
		return fmt.Errorf("Non riesco ad aprire il browser predefinito: %w. Puoi aprire direttamente %s in Edge, Chrome o Firefox.", err, htmlName)
	}
	return nil
}

func main() {
	executable, err := os.Executable()
	if err == nil {
		err = launch(executable, openBrowser)
	}
	if err != nil {
		showError(err.Error())
		os.Exit(1)
	}
}
