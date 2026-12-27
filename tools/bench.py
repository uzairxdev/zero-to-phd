import time,os,torch,soundfile as sf,sys
from huggingface_hub import snapshot_download
from chatterbox.tts_turbo import ChatterboxTurboTTS
torch.set_num_threads(int(sys.argv[1]))
m=ChatterboxTurboTTS.from_local(snapshot_download("ResembleAI/chatterbox-turbo",token=False,allow_patterns=["*.safetensors","*.json","*.txt","*.pt","*.model"]),"cpu")
m.prepare_conditionals("voice/approved.wav")
T=["Think of a cook in a kitchen. Tomatoes and onions come in. The cook follows a recipe, step by step. And out comes a hot bowl of soup.",
"Change the recipe, and the same cook, in the same kitchen, makes something completely different.",
"A computer works the same way. The information is the ingredients. The program is the recipe. And the result is the meal."]
os.makedirs("/tmp/s",exist_ok=True);d=0;t=time.time()
for i,x in enumerate(T):
    torch.manual_seed(100);a=m.generate(x).squeeze(0).numpy();d+=len(a)/m.sr;sf.write(f"/tmp/s/turbo{sys.argv[2]}{i}.wav",a,m.sr)
print("BENCH",sys.argv[1:],round(d,1),"s audio in",round(time.time()-t,1),"s",flush=True)
