package storage

import (
	"path"
	"strings"
)

// objectKey joins a folder and a file name into a bucket key, rejecting
// anything that would escape the bucket or the chosen folder.
func objectKey(folder, name string) (string, string) {
	if name == "" || strings.ContainsAny(name, "/\\") || name == "." || name == ".." {
		return "", "Enter a valid file name."
	}

	cleanFolder, problem := cleanFolder(folder)
	if problem != "" {
		return "", problem
	}
	if cleanFolder == "" {
		return name, ""
	}

	return cleanFolder + "/" + name, ""
}

func cleanKey(key string) (string, string) {
	cleaned, problem := cleanFolder(key)
	if cleaned == "" && problem == "" {
		return "", "Invalid path."
	}

	return cleaned, problem
}

func cleanFolder(folder string) (string, string) {
	folder = strings.Trim(folder, "/")
	if folder == "" {
		return "", ""
	}
	if strings.Contains(folder, "\\") {
		return "", "Invalid folder path."
	}

	for _, segment := range strings.Split(folder, "/") {
		if segment == ".." {
			return "", "Invalid folder path."
		}
	}

	cleaned := path.Clean(folder)
	if cleaned == "." {
		return "", ""
	}

	return cleaned, ""
}
