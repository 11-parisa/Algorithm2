window.InitUserScripts = function()
{
var player = GetPlayer();
var object = player.object;
var once = player.once;
var addToTimeline = player.addToTimeline;
var setVar = player.SetVar;
var getVar = player.GetVar;
var update = player.update;
var pointerX = player.pointerX;
var pointerY = player.pointerY;
var showPointer = player.showPointer;
var hidePointer = player.hidePointer;
var slideWidth = player.slideWidth;
var slideHeight = player.slideHeight;
window.Script88 = function()
{
  var player = GetPlayer();
var m = player.GetVar("Minutes");
var s = player.GetVar("Seconds");

// เติมเลข 0 ข้างหน้าถ้าเลขน้อยกว่า 10
var mStr = (m < 10) ? "0" + m : m;
var sStr = (s < 10) ? "0" + s : s;

// ส่งค่ากลับไปโชว์ที่หน้าจอ
player.SetVar("ShowMin", mStr);
player.SetVar("ShowSec", sStr);
}

window.Script89 = function()
{
  var player = GetPlayer();
var m = player.GetVar("Minutes");
var s = player.GetVar("Seconds");

// เติมเลข 0 ข้างหน้าถ้าเลขน้อยกว่า 10
var mStr = (m < 10) ? "0" + m : m;
var sStr = (s < 10) ? "0" + s : s;

// ส่งค่ากลับไปโชว์ที่หน้าจอ
player.SetVar("ShowMin", mStr);
player.SetVar("ShowSec", sStr);
}

window.Script90 = function()
{
  var player = GetPlayer();
var uName = player.GetVar("PlayerName"); 
var uScore = player.GetVar("score"); 

// --- ส่วนการคำนวณเวลา ---
var uMinutes = player.GetVar("Minutes"); // ดึงค่านาที
var uSeconds = player.GetVar("Seconds"); // ดึงค่าวินาที
var totalSeconds = (uMinutes * 60) + uSeconds; // แปลงนาทีเป็นวินาทีแล้วบวกวินาทีที่เหลือ
// -----------------------

var webAppUrl = "https://script.google.com/macros/s/AKfycbzqG15xEPnVHdOfh3WKiOzVJNrAEPFPHodDOksu6FpFM6nXu_KfxIVRmDWgD5MKsJcn2Q/exec"; 

// ส่งค่า totalSeconds ไปในพารามิเตอร์ time
var fullUrl = webAppUrl + "?name=" + encodeURIComponent(uName) + "&score=" + uScore + "&time=" + totalSeconds + "&level=level1"; 

fetch(fullUrl)
  .then(response => response.text())
  .then(data => {
    player.SetVar("top_ten", data); 
  });
}

window.Script91 = function()
{
  var player = GetPlayer();
var uName = player.GetVar("PlayerName"); 
var uScore = player.GetVar("score"); 

// --- ส่วนการคำนวณเวลา ---
var uMinutes = player.GetVar("Minutes"); // ดึงค่านาที
var uSeconds = player.GetVar("Seconds"); // ดึงค่าวินาที
var totalSeconds = (uMinutes * 60) + uSeconds; // แปลงนาทีเป็นวินาทีแล้วบวกวินาทีที่เหลือ
// -----------------------

var webAppUrl = "https://script.google.com/macros/s/AKfycbzqG15xEPnVHdOfh3WKiOzVJNrAEPFPHodDOksu6FpFM6nXu_KfxIVRmDWgD5MKsJcn2Q/exec"; 

// ส่งค่า totalSeconds ไปในพารามิเตอร์ time
var fullUrl = webAppUrl + "?name=" + encodeURIComponent(uName) + "&score=" + uScore + "&time=" + totalSeconds + "&level=level2"; 

fetch(fullUrl)
  .then(response => response.text())
  .then(data => {
    player.SetVar("top_ten", data); 
  });
}

window.Script92 = function()
{
  var player = GetPlayer();
var m = player.GetVar("Minutes");
var s = player.GetVar("Seconds");

// เติมเลข 0 ข้างหน้าถ้าเลขน้อยกว่า 10
var mStr = (m < 10) ? "0" + m : m;
var sStr = (s < 10) ? "0" + s : s;

// ส่งค่ากลับไปโชว์ที่หน้าจอ
player.SetVar("ShowMin", mStr);
player.SetVar("ShowSec", sStr);
}

window.Script93 = function()
{
  var player = GetPlayer();
var uName = player.GetVar("PlayerName"); 
var uScore = player.GetVar("score"); 

// --- ส่วนการคำนวณเวลา ---
var uMinutes = player.GetVar("Minutes"); // ดึงค่านาที
var uSeconds = player.GetVar("Seconds"); // ดึงค่าวินาที
var totalSeconds = (uMinutes * 60) + uSeconds; // แปลงนาทีเป็นวินาทีแล้วบวกวินาทีที่เหลือ
// -----------------------

var webAppUrl = "https://script.google.com/macros/s/AKfycbzqG15xEPnVHdOfh3WKiOzVJNrAEPFPHodDOksu6FpFM6nXu_KfxIVRmDWgD5MKsJcn2Q/exec"; 

// ส่งค่า totalSeconds ไปในพารามิเตอร์ time
var fullUrl = webAppUrl + "?name=" + encodeURIComponent(uName) + "&score=" + uScore + "&time=" + totalSeconds + "&level=level3"; 

fetch(fullUrl)
  .then(response => response.text())
  .then(data => {
    player.SetVar("top_ten", data); 
  });
}

window.Script94 = function()
{
  var player = GetPlayer();
var m = player.GetVar("Minutes");
var s = player.GetVar("Seconds");

// เติมเลข 0 ข้างหน้าถ้าเลขน้อยกว่า 10
var mStr = (m < 10) ? "0" + m : m;
var sStr = (s < 10) ? "0" + s : s;

// ส่งค่ากลับไปโชว์ที่หน้าจอ
player.SetVar("ShowMin", mStr);
player.SetVar("ShowSec", sStr);
}

window.Script95 = function()
{
  var player = GetPlayer();
var uName = player.GetVar("PlayerName"); 
var uScore = player.GetVar("score"); 

// --- ส่วนการคำนวณเวลา ---
var uMinutes = player.GetVar("Minutes"); // ดึงค่านาที
var uSeconds = player.GetVar("Seconds"); // ดึงค่าวินาที
var totalSeconds = (uMinutes * 60) + uSeconds; // แปลงนาทีเป็นวินาทีแล้วบวกวินาทีที่เหลือ
// -----------------------

var webAppUrl = "https://script.google.com/macros/s/AKfycbzqG15xEPnVHdOfh3WKiOzVJNrAEPFPHodDOksu6FpFM6nXu_KfxIVRmDWgD5MKsJcn2Q/exec"; 

// ส่งค่า totalSeconds ไปในพารามิเตอร์ time
var fullUrl = webAppUrl + "?name=" + encodeURIComponent(uName) + "&score=" + uScore + "&time=" + totalSeconds + "&level=level4"; 

fetch(fullUrl)
  .then(response => response.text())
  .then(data => {
    player.SetVar("top_ten", data); 
  });
}

window.Script96 = function()
{
  var player = GetPlayer();
var m = player.GetVar("Minutes");
var s = player.GetVar("Seconds");

// เติมเลข 0 ข้างหน้าถ้าเลขน้อยกว่า 10
var mStr = (m < 10) ? "0" + m : m;
var sStr = (s < 10) ? "0" + s : s;

// ส่งค่ากลับไปโชว์ที่หน้าจอ
player.SetVar("ShowMin", mStr);
player.SetVar("ShowSec", sStr);
}

window.Script97 = function()
{
  var player = GetPlayer();
var uName = player.GetVar("PlayerName"); 
var uScore = player.GetVar("score"); 

// --- ส่วนการคำนวณเวลา ---
var uMinutes = player.GetVar("Minutes"); // ดึงค่านาที
var uSeconds = player.GetVar("Seconds"); // ดึงค่าวินาที
var totalSeconds = (uMinutes * 60) + uSeconds; // แปลงนาทีเป็นวินาทีแล้วบวกวินาทีที่เหลือ
// -----------------------

var webAppUrl = "https://script.google.com/macros/s/AKfycbzqG15xEPnVHdOfh3WKiOzVJNrAEPFPHodDOksu6FpFM6nXu_KfxIVRmDWgD5MKsJcn2Q/exec"; 

// ส่งค่า totalSeconds ไปในพารามิเตอร์ time
var fullUrl = webAppUrl + "?name=" + encodeURIComponent(uName) + "&score=" + uScore + "&time=" + totalSeconds + "&level=level5"; 

fetch(fullUrl)
  .then(response => response.text())
  .then(data => {
    player.SetVar("top_ten", data); 
  });
}

window.Script98 = function()
{
  var player = GetPlayer();
var m = player.GetVar("Minutes");
var s = player.GetVar("Seconds");

// เติมเลข 0 ข้างหน้าถ้าเลขน้อยกว่า 10
var mStr = (m < 10) ? "0" + m : m;
var sStr = (s < 10) ? "0" + s : s;

// ส่งค่ากลับไปโชว์ที่หน้าจอ
player.SetVar("ShowMin", mStr);
player.SetVar("ShowSec", sStr);
}

window.Script99 = function()
{
  var player = GetPlayer();
var uName = player.GetVar("PlayerName"); 
var uScore = player.GetVar("score"); 

// --- ส่วนการคำนวณเวลา ---
var uMinutes = player.GetVar("Minutes"); // ดึงค่านาที
var uSeconds = player.GetVar("Seconds"); // ดึงค่าวินาที
var totalSeconds = (uMinutes * 60) + uSeconds; // แปลงนาทีเป็นวินาทีแล้วบวกวินาทีที่เหลือ
// -----------------------

var webAppUrl = "https://script.google.com/macros/s/AKfycbzqG15xEPnVHdOfh3WKiOzVJNrAEPFPHodDOksu6FpFM6nXu_KfxIVRmDWgD5MKsJcn2Q/exec"; 

// ส่งค่า totalSeconds ไปในพารามิเตอร์ time
var fullUrl = webAppUrl + "?name=" + encodeURIComponent(uName) + "&score=" + uScore + "&time=" + totalSeconds + "&level=level6"; 

fetch(fullUrl)
  .then(response => response.text())
  .then(data => {
    player.SetVar("top_ten", data); 
  });
}

window.Script100 = function()
{
  var player = GetPlayer();
var m = player.GetVar("Minutes");
var s = player.GetVar("Seconds");

// เติมเลข 0 ข้างหน้าถ้าเลขน้อยกว่า 10
var mStr = (m < 10) ? "0" + m : m;
var sStr = (s < 10) ? "0" + s : s;

// ส่งค่ากลับไปโชว์ที่หน้าจอ
player.SetVar("ShowMin", mStr);
player.SetVar("ShowSec", sStr);
}

window.Script101 = function()
{
  var player = GetPlayer();
var uName = player.GetVar("PlayerName"); 
var uScore = player.GetVar("score"); 

// --- ส่วนการคำนวณเวลา ---
var uMinutes = player.GetVar("Minutes"); // ดึงค่านาที
var uSeconds = player.GetVar("Seconds"); // ดึงค่าวินาที
var totalSeconds = (uMinutes * 60) + uSeconds; // แปลงนาทีเป็นวินาทีแล้วบวกวินาทีที่เหลือ
// -----------------------

var webAppUrl = "https://script.google.com/macros/s/AKfycbzqG15xEPnVHdOfh3WKiOzVJNrAEPFPHodDOksu6FpFM6nXu_KfxIVRmDWgD5MKsJcn2Q/exec"; 

// ส่งค่า totalSeconds ไปในพารามิเตอร์ time
var fullUrl = webAppUrl + "?name=" + encodeURIComponent(uName) + "&score=" + uScore + "&time=" + totalSeconds + "&level=level7"; 

fetch(fullUrl)
  .then(response => response.text())
  .then(data => {
    player.SetVar("top_ten", data); 
  });
}

window.Script102 = function()
{
  var player = GetPlayer();
var m = player.GetVar("Minutes");
var s = player.GetVar("Seconds");

// เติมเลข 0 ข้างหน้าถ้าเลขน้อยกว่า 10
var mStr = (m < 10) ? "0" + m : m;
var sStr = (s < 10) ? "0" + s : s;

// ส่งค่ากลับไปโชว์ที่หน้าจอ
player.SetVar("ShowMin", mStr);
player.SetVar("ShowSec", sStr);
}

window.Script103 = function()
{
  var player = GetPlayer();
var uName = player.GetVar("PlayerName"); 
var uScore = player.GetVar("score"); 

// --- ส่วนการคำนวณเวลา ---
var uMinutes = player.GetVar("Minutes"); // ดึงค่านาที
var uSeconds = player.GetVar("Seconds"); // ดึงค่าวินาที
var totalSeconds = (uMinutes * 60) + uSeconds; // แปลงนาทีเป็นวินาทีแล้วบวกวินาทีที่เหลือ
// -----------------------

var webAppUrl = "https://script.google.com/macros/s/AKfycbzqG15xEPnVHdOfh3WKiOzVJNrAEPFPHodDOksu6FpFM6nXu_KfxIVRmDWgD5MKsJcn2Q/exec"; 

// ส่งค่า totalSeconds ไปในพารามิเตอร์ time
var fullUrl = webAppUrl + "?name=" + encodeURIComponent(uName) + "&score=" + uScore + "&time=" + totalSeconds + "&level=level8"; 

fetch(fullUrl)
  .then(response => response.text())
  .then(data => {
    player.SetVar("top_ten", data); 
  });
}

window.Script104 = function()
{
  var player = GetPlayer();
var m = player.GetVar("Minutes");
var s = player.GetVar("Seconds");

// เติมเลข 0 ข้างหน้าถ้าเลขน้อยกว่า 10
var mStr = (m < 10) ? "0" + m : m;
var sStr = (s < 10) ? "0" + s : s;

// ส่งค่ากลับไปโชว์ที่หน้าจอ
player.SetVar("ShowMin", mStr);
player.SetVar("ShowSec", sStr);
}

window.Script105 = function()
{
  var player = GetPlayer();
var uName = player.GetVar("PlayerName"); 
var uScore = player.GetVar("score"); 

// --- ส่วนการคำนวณเวลา ---
var uMinutes = player.GetVar("Minutes"); // ดึงค่านาที
var uSeconds = player.GetVar("Seconds"); // ดึงค่าวินาที
var totalSeconds = (uMinutes * 60) + uSeconds; // แปลงนาทีเป็นวินาทีแล้วบวกวินาทีที่เหลือ
// -----------------------

var webAppUrl = "https://script.google.com/macros/s/AKfycbzqG15xEPnVHdOfh3WKiOzVJNrAEPFPHodDOksu6FpFM6nXu_KfxIVRmDWgD5MKsJcn2Q/exec"; 

// ส่งค่า totalSeconds ไปในพารามิเตอร์ time
var fullUrl = webAppUrl + "?name=" + encodeURIComponent(uName) + "&score=" + uScore + "&time=" + totalSeconds + "&level=level9"; 

fetch(fullUrl)
  .then(response => response.text())
  .then(data => {
    player.SetVar("top_ten", data); 
  });
}

};
