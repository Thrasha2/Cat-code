use serde::Serialize;
use std::{fs, path::Path, process::Command};
#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        .plugin(tauri_plugin_dialog::init())
        .invoke_handler(tauri::generate_handler![
            list_directory, read_text_file, write_text_file, create_file,
            create_directory, remove_path, rename_path, run_command
        ])
        .run(tauri::generate_context!())
        .expect("error while running CatCode");
}
#[derive(Serialize)]
struct FileEntry { name: String, path: String, is_dir: bool }
#[derive(Serialize)]
struct CommandResult { stdout: String, stderr: String, code: Option<i32> }

#[tauri::command]
fn list_directory(path: String) -> Result<Vec<FileEntry>, String> {
    let mut entries = Vec::new();
    for item in fs::read_dir(&path).map_err(|e| e.to_string())? {
        let item = item.map_err(|e| e.to_string())?;
        let meta = item.metadata().map_err(|e| e.to_string())?;
        entries.push(FileEntry {
            name: item.file_name().to_string_lossy().to_string(),
            path: item.path().to_string_lossy().to_string(),
            is_dir: meta.is_dir(),
        });
    }
    entries.sort_by(|a, b| b.is_dir.cmp(&a.is_dir).then_with(|| a.name.to_lowercase().cmp(&b.name.to_lowercase())));
    Ok(entries)
}
#[tauri::command]
fn read_text_file(path: String) -> Result<String, String> { fs::read_to_string(path).map_err(|e| e.to_string()) }
#[tauri::command]
fn write_text_file(path: String, content: String) -> Result<(), String> {
    fs::write(path, content).map_err(|e| e.to_string())
}
#[tauri::command]
fn create_file(path: String) -> Result<(), String> {
    fs::OpenOptions::new().write(true).create_new(true).open(path).map(|_| ()).map_err(|e| e.to_string())
}
#[tauri::command]
fn create_directory(path: String) -> Result<(), String> { fs::create_dir_all(path).map_err(|e| e.to_string()) }
#[tauri::command]
fn remove_path(path: String) -> Result<(), String> {
    let p = Path::new(&path);
    if p.is_dir() { fs::remove_dir_all(p) } else { fs::remove_file(p) }.map_err(|e| e.to_string())
}
#[tauri::command]
fn rename_path(from: String, to: String) -> Result<(), String> { fs::rename(from, to).map_err(|e| e.to_string()) }
#[tauri::command]
fn run_command(command: String, cwd: String) -> Result<CommandResult, String> {
    #[cfg(target_os = "windows")]
    let output = Command::new("cmd").args(["/C", &command]).current_dir(cwd).output();
    #[cfg(not(target_os = "windows"))]
    let output = Command::new("sh").args(["-lc", &command]).current_dir(cwd).output();
    let output = output.map_err(|e| e.to_string())?;
    Ok(CommandResult {
        stdout: String::from_utf8_lossy(&output.stdout).to_string(),
        stderr: String::from_utf8_lossy(&output.stderr).to_string(),
        code: output.status.code(),
    })
}
