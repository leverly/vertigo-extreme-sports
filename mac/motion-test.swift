import AppKit
import WebKit

func verify(_ host:GameApp){
    let args=CommandLine.arguments
    let stride=args.contains("--quick") ? 12 : 1
    #if QUALITY_TEST
    let folder=".build/parity"
    #else
    let folder=".build/motion"
    #endif
    let root=URL(fileURLWithPath:FileManager.default.currentDirectoryPath)
        .appendingPathComponent(folder).appendingPathComponent(args.contains("--before") ? "before" : "after")
    func call(_ script:String,_ args:[String:Any],_ next:@escaping(Any)->Void) {
        host.game.callAsyncJavaScript(script,arguments:args,in:nil,in:.page){ result in
            switch result {
            case .failure(let err):print(err);exit(1)
            case .success(let data):next(data)
            }
        }
    }
    call("return window.cases||window.failure",[:]){data in
        guard let list=data as? [[Any]] else{print(data);exit(1)}
        func capture(_ i:Int){
            if i>=list.count {print("DONE");exit(0)}
            let id=list[i][0] as! String,n=list[i][1] as! Int
            if let opt=args.first(where:{$0.hasPrefix("--only=")}),!opt.dropFirst(7).split(separator:",").contains(Substring(id)){
                capture(i+1);return
            }
            let dir=root.appendingPathComponent(id)
            do {try FileManager.default.createDirectory(at:dir,withIntermediateDirectories:true)} catch{print(error);exit(1)}
            func read(_ j:Int){
                if j>=n {print(id,n);fflush(stdout);capture(i+1);return}
                call("return window.getFrames(j,count,skip)",["j":j,"count":min(6,(n-j+stride-1)/stride),"skip":stride]){v in
                    guard let frames=v as? [String],!frames.isEmpty else{print(v);exit(1)}
                    for (k,item) in frames.enumerated(){
                        let path=dir.appendingPathComponent(String(format:"%04d.jpg",j+k*stride))
                        do{try Data(base64Encoded:item)!.write(to:path)}catch{print(error);exit(1)}
                    }
                    read(j+frames.count*stride)
                }
            }
            call("return await window.loadScene(i)",["i":i]){err in
                guard let msg=err as? String,msg.isEmpty else{print(err);exit(1)}
                if args.contains("--bench"){
                    call("return await window.measure(30000)",[:]){stats in print(id,stats);fflush(stdout);capture(i+1)}
                }else{read(0)}
            }
        }
        capture(0)
    }
    DispatchQueue.main.asyncAfter(deadline:.now()+420){exit(2)}
}
