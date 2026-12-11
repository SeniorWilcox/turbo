// Hides the extra console window on Windows in release builds.
#![cfg_attr(not(debug_assertions), windows_subsystem = "windows")]

use tauri::{Emitter, Manager};

fn main() {
    // On Linux, WebKitGTK's GPU video path can freeze the picture (the sound keeps playing),
    // especially in virtual machines and with some drivers. Software compositing keeps the video
    // moving. These variables must be set before the first webview is created.
    #[cfg(target_os = "linux")]
    {
        if std::env::var_os("WEBKIT_DISABLE_DMABUF_RENDERER").is_none() {
            std::env::set_var("WEBKIT_DISABLE_DMABUF_RENDERER", "1");
        }
        if std::env::var_os("WEBKIT_DISABLE_COMPOSITING_MODE").is_none() {
            std::env::set_var("WEBKIT_DISABLE_COMPOSITING_MODE", "1");
        }
    }

    tauri::Builder::default()
        // Must be the first plugin. A second launch hands over to the running copy and exits.
        // The running copy brings its window forward and tells the page, which shows the message
        // in the user's language.
        .plugin(tauri_plugin_single_instance::init(|app, _args, _cwd| {
            if let Some(window) = app.get_webview_window("main") {
                let _ = window.unminimize();
                let _ = window.show();
                let _ = window.set_focus();
                let _ = window.emit("app:already-running", ());
            }
        }))
        .plugin(tauri_plugin_opener::init())
        .plugin(tauri_plugin_process::init())
        .setup(|app| {
            // A problem with the updater must never stop the app from starting.
            if let Err(error) = app.handle().plugin(tauri_plugin_updater::Builder::new().build()) {
                eprintln!("updater could not start: {error}");
            }
            Ok(())
        })
        .run(tauri::generate_context!())
        .expect("error while running TURBO");
}
