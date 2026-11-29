//go:build !windows

// Linux/macOS builds are for unit QA only. No desktop command or listener.
package main

import (
	"errors"
	"fmt"
	"os"
)

func openBrowser(uri string) error {
	return errors.New("Avvio distribuito soltanto per Windows; su questo sistema apri direttamente il file HTML completo")
}
func showError(message string) { fmt.Fprintln(os.Stderr, message) }
