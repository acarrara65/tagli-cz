import cv2, numpy as np, json,sys
im=cv2.imread('cow_clean.png')
b=cv2.bilateralFilter(cv2.medianBlur(im,7),9,40,9)
lab=cv2.cvtColor(b,cv2.COLOR_BGR2LAB)
seeds={'collo':(300,200,18),'reale':(420,190,22),'spalla':(400,320,22),'costata':(560,220,20),'lombata':(700,280,20),'filetto':(720,205,16),'scamone':(870,180,20),'fesa':(880,300,20),'noce':(985,270,12),'girello':(952,395,14),'geretto_post':(925,450,16),'geretto_ant':(410,450,16),'biancostato':(560,370,20),'pancia':(700,380,18)}
H,W=im.shape[:2]
res={};vis=im.copy();ov=im.copy()
rng=np.random.default_rng(1)
taken=np.zeros((H,W),np.uint8)
for k,(x,y,t) in seeds.items():
    s=lab[y,x].astype(int)
    d=np.sqrt(((lab.astype(int)-s)**2).sum(2))
    m=(d<t).astype(np.uint8)*255
    m=cv2.morphologyEx(m,cv2.MORPH_OPEN,np.ones((7,7),np.uint8))
    n,cc=cv2.connectedComponents(m,4)
    m=((cc==cc[y,x])*255).astype(np.uint8)
    m=cv2.morphologyEx(m,cv2.MORPH_CLOSE,cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(25,25)))
    # fill holes
    cs,_=cv2.findContours(m,cv2.RETR_EXTERNAL,cv2.CHAIN_APPROX_SIMPLE)
    c=max(cs,key=cv2.contourArea)
    c=cv2.approxPolyDP(c,2,True)
    res[k]=c.reshape(-1,2).tolist()
    col=[int(v) for v in rng.integers(0,255,3)]
    cv2.drawContours(ov,[c],-1,col,-1)
    print(k,int(cv2.contourArea(c)),len(c))
vis=cv2.addWeighted(im,0.4,ov,0.6,0)
json.dump(res,open('regions.json','w'))
cv2.imwrite('vis.png',vis)
