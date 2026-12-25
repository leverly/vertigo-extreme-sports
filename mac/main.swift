import AppKit
import WebKit

// All resources are inside the signed bundle. Navigation and assets stay local.
final class Resources: NSObject, WKURLSchemeHandler {
    let root = Bundle.main.resourceURL!.appendingPathComponent("Game")
    func webView(_ webView: WKWebView, start task: WKURLSchemeTask) {
        guard let url = task.request.url, url.host == "game" else {
            task.didFailWithError(URLError(.badURL)); return
        }
        let file = root.appendingPathComponent(url.path).standardizedFileURL
        let types = ["html":"text/html", "css":"text/css", "js":"application/javascript",
                     "png":"image/png", "webp":"image/webp", "woff2":"font/woff2"]
        guard file.path.hasPrefix(root.path + "/"), let mime = types[file.pathExtension],
              let data = try? Data(contentsOf: file) else {
            task.didFailWithError(URLError(.fileDoesNotExist)); return
        }
        let response = HTTPURLResponse(url: url, statusCode: 200, httpVersion: "HTTP/1.1",
             headerFields:["Content-Type":mime, "Access-Control-Allow-Origin":"*"])!
        task.didReceive(response)
        task.didReceive(data)
        task.didFinish()
    }
    func webView(_ webView: WKWebView, stop task: WKURLSchemeTask) {}
}

final class DragRegion: NSView {
    override var mouseDownCanMoveWindow: Bool { true }
    override func mouseDown(with event:NSEvent) {
        if event.clickCount == 2 { window?.zoom(nil) }
        else { window?.performDrag(with:event) }
    }
}

final class GameApp: NSObject, NSApplicationDelegate, WKScriptMessageHandler, WKNavigationDelegate {
    var window:NSWindow!
    var game:WKWebView!
    let store = UserDefaults.standard
    func applicationDidFinishLaunching(_ notification: Notification) {
        NSApp.appearance = NSAppearance(named:.darkAqua)
        let menu = NSMenu()
        let app = menu.addItem(withTitle:"VERTIGO", action:nil, keyEquivalent:"")
        let sub = NSMenu()
        sub.addItem(withTitle:"隐藏 VERTIGO", action:#selector(NSApplication.hide(_:)), keyEquivalent:"h")
        sub.addItem(.separator())
        sub.addItem(withTitle:"退出 VERTIGO", action:#selector(NSApplication.terminate(_:)), keyEquivalent:"q")
        app.submenu = sub
        let item = menu.addItem(withTitle:"窗口",action:nil,keyEquivalent:"")
        let wm = NSMenu(title:"窗口")
        wm.addItem(withTitle:"最小化",action:#selector(NSWindow.performMiniaturize(_:)),keyEquivalent:"m")
        wm.addItem(withTitle:"全屏显示",action:#selector(NSWindow.toggleFullScreen(_:)),keyEquivalent:"f").keyEquivalentModifierMask = [.control,.command]
        wm.addItem(withTitle:"关闭",action:#selector(NSWindow.performClose(_:)),keyEquivalent:"w")
        item.submenu=wm
        NSApp.mainMenu=menu

        let config = WKWebViewConfiguration()
        config.setURLSchemeHandler(Resources(), forURLScheme:"vertigo")
        config.mediaTypesRequiringUserActionForPlayback = []
        let controller = config.userContentController
        controller.add(self,name:"game")
        #if FLIGHT_CLOCK
        controller.addUserScript(flightClock)
        #endif
        if let value=store.string(forKey:"v1"),let literal=try? JSONEncoder().encode(value) {
            controller.addUserScript(WKUserScript(source:"window.vertigoData = "+String(decoding:literal,as:UTF8.self),
                injectionTime:.atDocumentStart,forMainFrameOnly:true))
        }
        let rect = NSScreen.main!.visibleFrame
        let width = min(rect.width*0.94,rect.height*1.54,1680)
        window=NSWindow(contentRect:NSRect(x:0,y:0,width:width,height:width/1.6),
            styleMask:[.titled,.closable,.miniaturizable,.resizable,.fullSizeContentView],backing:.buffered,defer:false)
        window.title="VERTIGO · 极境"
        window.titlebarAppearsTransparent=true
        window.titleVisibility = .hidden
        window.backgroundColor = NSColor(calibratedWhite:0.06,alpha:1)
        window.contentMinSize=NSSize(width:960,height:600)
        window.collectionBehavior = .fullScreenPrimary
        let view=window.contentView!
        game=WKWebView(frame:view.bounds,configuration:config)
        game.navigationDelegate=self
        game.autoresizingMask=[.width,.height]
        game.underPageBackgroundColor = .black
        view.addSubview(game)
        let bar=DragRegion(frame:NSRect(x:0,y:view.bounds.height-24,width:view.bounds.width,height:24))
        bar.autoresizingMask=[.width,.minYMargin]
        view.addSubview(bar)
        window.center()
        #if BACKGROUND_TEST
        window.orderBack(nil)
        #else
        window.makeKeyAndOrderFront(nil)
        window.makeFirstResponder(game)
        NSApp.activate(ignoringOtherApps:true)
        #endif
        let sports = ["jetski", "highwire", "kayak", "bungee", "wingsuit", "skydive", "parkour", "moto", "snowboard", "f1", "surf"]
        let entry = sports.first { CommandLine.arguments.contains("--" + $0) }
        let fragment = entry.map { "#" + $0 } ?? ""
        game.load(URLRequest(url:URL(string:"vertigo://game/index.html" + fragment)!))
    }
    func webView(_ webView:WKWebView, decidePolicyFor action:WKNavigationAction,decisionHandler:@escaping(WKNavigationActionPolicy)->Void){
        decisionHandler(action.request.url?.scheme=="vertigo" ? .allow : .cancel)
    }
    func userContentController(_ userContentController:WKUserContentController,didReceive message:WKScriptMessage){
        guard message.frameInfo.isMainFrame,let fields=message.body as? [String:Any] else{return}
        if let data=fields["save"] as? String { store.set(data,forKey:"v1") }
        if fields["full"] as? Bool == true { window.toggleFullScreen(nil) }
    }
    func applicationShouldTerminateAfterLastWindowClosed(_ sender:NSApplication)->Bool{true}
    func webViewWebContentProcessDidTerminate(_ webView:WKWebView){webView.reload()}
    #if GAME_TEST
    func webView(_ webView:WKWebView,didFinish navigation:WKNavigation!){verify(self)}
    #endif
}

let app=NSApplication.shared
let delegate=GameApp()
app.delegate=delegate
#if BACKGROUND_TEST
app.setActivationPolicy(.accessory)
#else
app.setActivationPolicy(.regular)
#endif
app.run()
