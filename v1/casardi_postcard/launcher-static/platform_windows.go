//go:build windows

package main

import (
	"fmt"
	"syscall"
	"unsafe"
)

func openBrowser(uri string) error {
	shell := syscall.NewLazyDLL("shell32.dll").NewProc("ShellExecuteW")
	verb, err := syscall.UTF16PtrFromString("open")
	if err != nil {
		return err
	}
	target, err := syscall.UTF16PtrFromString(uri)
	if err != nil {
		return err
	}
	result, _, _ := shell.Call(0, uintptr(unsafe.Pointer(verb)), uintptr(unsafe.Pointer(target)), 0, 0, 1)
	if result <= 32 {
		return fmt.Errorf("associazione HTML/ShellExecuteW, codice %d", result)
	}
	return nil
}
func showError(message string) {
	title, _ := syscall.UTF16PtrFromString("Cartolina Casardi · QR senza tunnel")
	text, _ := syscall.UTF16PtrFromString(message)
	syscall.NewLazyDLL("user32.dll").NewProc("MessageBoxW").Call(0, uintptr(unsafe.Pointer(text)), uintptr(unsafe.Pointer(title)), 0x10)
}
