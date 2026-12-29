use tauri::{Emitter, Manager};

// One entry point for every platform. On Android, the same code runs inside the app's WebView.
#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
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

    let builder = tauri::Builder::default();

    // Desktop only: one running copy at a time. Must be the first plugin.
    #[cfg(desktop)]
    let builder = builder.plugin(tauri_plugin_single_instance::init(|app, _args, _cwd| {
        if let Some(window) = app.get_webview_window("main") {
            let _ = window.unminimize();
            let _ = window.show();
            let _ = window.set_focus();
            let _ = window.emit("app:already-running", ());
        }
    }));

    let builder = builder.plugin(tauri_plugin_opener::init());

    // Desktop only: signed updates and restart. On Android the store (or the APK link) handles updates.
    #[cfg(desktop)]
    let builder = builder
        .plugin(tauri_plugin_process::init())
        .setup(|app| {
            // A problem with the updater must never stop the app from starting.
            if let Err(error) = app.handle().plugin(tauri_plugin_updater::Builder::new().build()) {
                eprintln!("updater could not start: {error}");
            }
            Ok(())
        });

    builder
        .run(tauri::generate_context!())
        .expect("error while running TURBO");
}
