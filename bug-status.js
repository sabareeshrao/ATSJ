function bugStatus(defects,day,step){return defects.filter(d=>d.day===day&&d.opened<=step).map(d=>({...d,fixed:Number.isInteger(d.verifiedAt)&&step>=d.verifiedAt}))}
if(typeof module!=="undefined")module.exports=bugStatus;else window.ATSJ_BUG_STATUS=bugStatus;
