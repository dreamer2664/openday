package main

import (
	"errors"
	"net/url"
	"os"
	"path/filepath"
	"strings"
	"testing"
)

const fixture = `<!doctype html><html><body><div id="static-qr-box"></div><script>const CASARDI_STATIC_CONFIG={};globalThis.CasardiStaticQR={};</script></body></html>`

func TestFileURIs(t *testing.T) {
	cases := []struct{ path, want string }{
		{`C:\Cartolina Casardi\Cartolina.html`, `file:///C:/Cartolina%20Casardi/Cartolina.html`},
		{`D:\Scuola à & # %\Cartolina.html`, `file:///D:/Scuola%20%C3%A0%20&%20%23%20%25/Cartolina.html`},
		{`\\pc-scuola\stand condiviso\cartolina.html`, `file://pc-scuola/stand%20condiviso/cartolina.html`},
		{`/tmp/à scuola #1/Cartolina.html`, `file:///tmp/%C3%A0%20scuola%20%231/Cartolina.html`},
	}
	for _, c := range cases {
		t.Run(c.path, func(t *testing.T) {
			got := fileURI(c.path)
			if got != c.want {
				t.Fatalf("got %q want %q", got, c.want)
			}
			u, err := url.Parse(got)
			if err != nil || u.Scheme != "file" || u.RawQuery != "" || u.Fragment != "" {
				t.Fatalf("unsafe URI %v %v", u, err)
			}
		})
	}
}
func TestLaunchOnlyPairedLocalHTML(t *testing.T) {
	d := filepath.Join(t.TempDir(), "Scuola à & #%")
	if err := os.Mkdir(d, 0700); err != nil {
		t.Fatal(err)
	}
	html := filepath.Join(d, htmlName)
	if err := os.WriteFile(html, []byte(fixture), 0600); err != nil {
		t.Fatal(err)
	}
	called := 0
	err := launch(filepath.Join(d, "AVVIA_CARTOLINA_QR_STATICO.exe"), func(uri string) error {
		called++
		if uri != fileURI(html) {
			t.Fatalf("not the paired HTML: %s", uri)
		}
		return nil
	})
	if err != nil || called != 1 {
		t.Fatalf("launch %v calls %d", err, called)
	}
}
func TestMissingDirectoryEmptyWrongEdition(t *testing.T) {
	for _, kind := range []string{"missing", "directory", "empty", "wrong-edition", "incomplete-config", "oversized"} {
		t.Run(kind, func(t *testing.T) {
			d := t.TempDir()
			target := filepath.Join(d, htmlName)
			switch kind {
			case "directory":
				if err := os.Mkdir(target, 0700); err != nil {
					t.Fatal(err)
				}
			case "empty":
				os.WriteFile(target, nil, 0600)
			case "wrong-edition":
				os.WriteFile(target, []byte("<html>Vecchia consegna</html>"), 0600)
			case "incomplete-config":
				os.WriteFile(target, []byte(`<div id="static-qr-box">CasardiStaticQR</div>`), 0600)
			case "oversized":
				f, err := os.Create(target)
				if err != nil {
					t.Fatal(err)
				}
				if err = f.Truncate(40*1024*1024 + 1); err != nil {
					t.Fatal(err)
				}
				f.Close()
			}
			calls := 0
			err := launch(filepath.Join(d, "launcher.exe"), func(string) error { calls++; return nil })
			if err == nil || calls != 0 {
				t.Fatalf("opened invalid/missing HTML: %v %d", err, calls)
			}
		})
	}
}
func TestDefaultBrowserFailureReported(t *testing.T) {
	d := t.TempDir()
	os.WriteFile(filepath.Join(d, htmlName), []byte(fixture), 0600)
	err := launch(filepath.Join(d, "launcher.exe"), func(string) error { return errors.New("associazione mancante") })
	if err == nil || !strings.Contains(err.Error(), "associazione mancante") || !strings.Contains(err.Error(), htmlName) {
		t.Fatal(err)
	}
}
