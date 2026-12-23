import AppKit
import WebKit
func verify(_ host:GameApp) {
    let args=CommandLine.arguments
    let scenery=args.contains("--scenery")
    let root=URL(fileURLWithPath: FileManager.default.currentDirectoryPath+(scenery ? "/.build/scenery" : "/production/lighting"))
    let quick=["alps","turn","fjordBank","mesa","bridge","craft","port","night"]
    host.game.evaluateJavaScript("window.shots || window.fail || document.body.innerHTML"){result,err in
      guard let keys=result as? [String] else{ print(String(describing:result),String(describing:err)); exit(1) }
      func next(_ i:Int) {
        if i==keys.count*(args.contains("--pair") ? 2 : 1) {print("DONE");exit(0)}
        let before=i>=keys.count
        let bucket=before ? "before" : "after"
        let name=keys[i%keys.count]
        if let list=args.first(where:{$0.hasPrefix("--only=")}), !list.dropFirst(7).split(separator:",").contains(Substring(name)) {next(i+1);return}
        if args.contains("--quick") && !quick.contains(name){next(i+1);return}
        host.game.callAsyncJavaScript("try{return await window.capture(i,bench,before)}catch(e){return {error:e.message+e.stack}}",arguments:["i":i%keys.count,"before":before,"bench": !before && args.contains("--bench") && ["alps","low","high","bridge","sea","port"].contains(name)],in:nil,in:.page){ result in
          switch result{
          case .failure(let error):print(error);exit(1)
          case .success(let value):
            guard let sample=value as? [String:String], let jpeg=sample["jpeg"],let data=Data(base64Encoded:jpeg) else{print(String(describing:value));exit(1)}
            do {try data.write(to:root.appendingPathComponent(bucket).appendingPathComponent(name+".jpg"))} catch{print(error);exit(1)}
            print(bucket,name,sample["detail"] ?? "");fflush(stdout)
            next(i+1)
          }
        }
      }
      next(0)
    }
    DispatchQueue.main.asyncAfter(deadline:.now()+150){exit(2)}
}
