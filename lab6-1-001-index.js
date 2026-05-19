
function openTab(evt, tabName) {
    let tabcontent = document.getElementsByClassName("tabcontent");
    for (let i = 0; i < tabcontent.length; i++) {
        tabcontent[i].style.display = "none";
    }
    let tablinks = document.getElementsByClassName("tablinks");
    for (let i = 0; i < tablinks.length; i++) {
        tablinks[i].classList.remove("active");
    }
    document.getElementById(tabName).style.display = "block";
    evt.currentTarget.classList.add("active");
}

let modal = document.getElementById("login-modal");
let btn = document.getElementById("login-btn");
let span = document.getElementsByClassName("close")[0];

btn.onclick = function () {
    modal.style.display = "block";
}
span.onclick = function () {
    modal.style.display = "none";
}
window.onclick = function (event) {
    if (event.target == modal) {
        modal.style.display = "none";
    }
}

document.getElementById('register-submit').addEventListener('click', function (e) {
    e.preventDefault();
    let username = document.getElementById('reg-username').value;
    let email = document.getElementById('reg-email').value;
    let password = document.getElementById('reg-password').value;
    let confirm = document.getElementById('reg-confirm').value;

    if (password !== confirm) {
        alert('密码不匹配');
        return;
    }
    let users = JSON.parse(localStorage.getItem('users')) || [];
    let userExists = users.find(user => user.username === username);
    if (userExists) {
        alert('用户已存在');
        return;
    }

    users.push({ username, email, password });
    localStorage.setItem('users', JSON.stringify(users));
    alert('注册成功');
    openTab(e, 'login');
});

document.getElementById('login-submit').addEventListener('click', function (e) {
    e.preventDefault();
    let username = document.getElementById('login-username').value;
    let password = document.getElementById('login-password').value;
    let users = JSON.parse(localStorage.getItem('users')) || [];
    let user = users.find(user =>
        (user.username === username || user.email === username) && user.password === password
    );

    if (user) {
        alert('登录成功');
        modal.style.display = "none";
        User.isLogin = true;


        let loginBtn = document.getElementById("login-btn");
        loginBtn.parentNode.innerHTML = `
            <span style="color:#fff;margin-right:8px">已登录</span>
            <button id="logoutBtn" style="background:#388e3c;color:white;border:none;padding:8px 16px;border-radius:4px;cursor:pointer">退出登录</button>
        `;
        document.getElementById("logoutBtn").onclick = function () {
            User.isLogin = false;
            User.cart = [];
            this.parentNode.innerHTML = `<button id="login-btn">登录</button>`;
            btn = document.getElementById("login-btn");
            btn.onclick = function () { modal.style.display = "block"; }
        }
    } else {
        alert('用户名或密码错误');
    }
});


document.getElementById("reg-password").oninput = function () {
    let v = this.value;
    let level = /[A-Z]/.test(v) && /[0-9]/.test(v) && v.length >= 6 ? "强" :
        v.length >= 6 ? "中" : "弱";
    document.getElementById("pwdLevel").innerText = "强度：" + level;
};


function Book(name, author, price, score) {
    this.name = name;
    this.author = author;
    this.price = price;
    this.score = score;
}

const User = {
    isLogin: false,
    cart: []
};

const books = [
    new Book("解忧杂货店", "东野圭吾", 32.8, 5),
    new Book("平凡的世界", "路遥", 45, 4.5),
    new Book("云边有个小卖部", "张嘉佳", 28.5, 5),
    new Book("草房子", "曹文轩", 22, 4.5),
    new Book("活着", "余华", 29.8, 5),
    new Book("我与地坛", "史铁生", 26.8, 4.9),
    new Book("边城", "沈从文", 25, 4.7),
    new Book("许三观卖血记", "余华", 27, 4.6),
    new Book("追风筝的人", "胡赛尼", 32, 5),
    new Book("小王子", "圣埃克苏佩里", 19.9, 5),
    new Book("围城", "钱钟书", 26, 4.7),
    new Book("挪威的森林", "村上春树", 28, 4.6),
    new Book("目送", "龙应台", 24.5, 4.8),
    new Book("撒哈拉的故事", "三毛", 23.8, 4.9),
    new Book("三体", "刘慈欣", 38, 5),
    new Book("红楼梦", "曹雪芹", 58, 5),
    new Book("西游记", "吴承恩", 45, 4.8),
    new Book("水浒传", "施耐庵", 42, 4.7),
    new Book("三国演义", "罗贯中", 46, 4.8),
    new Book("朝花夕拾", "鲁迅", 20, 4.6)
];


const searchInput = document.getElementById("searchInput");
const searchBtn = document.getElementById("searchBtn");
const searchResult = document.getElementById("searchResult");
const searchContainer = document.querySelector(".search-container");
let history = JSON.parse(localStorage.getItem("history")) || [];

let historyWrap = document.createElement("div");
historyWrap.style.cssText = `
    position:absolute; top:34px; left:0; width:300px;
    background:#fff; color:#333; padding:8px;
    border-radius:6px; box-shadow:0 3px 10px #ccc;
    z-index:98; display:none;
`;
searchContainer.appendChild(historyWrap);

function doSearch() {
    let key = searchInput.value.trim();
    if (!key) return;

    let result = books.filter(b =>
        b.name.includes(key) || b.author.includes(key)
    );

    searchResult.innerHTML = "";
    if (result.length === 0) {
        searchResult.innerHTML = "<div class='search-item'>暂无匹配图书</div>";
    } else {
        result.forEach(b => {
            let div = document.createElement("div");
            div.className = "search-item";
            div.innerText = `${b.name} - ${b.author} - ¥${b.price}`;
            searchResult.appendChild(div);
        });
    }
    searchResult.style.display = "block";

    if (!history.includes(key)) {
        history.unshift(key);
        localStorage.setItem("history", JSON.stringify(history));
    }
    renderHistory();
}

function renderHistory() {
    if (history.length === 0) {
        historyWrap.style.display = "none";
        return;
    }
    historyWrap.style.display = "block";
    let html = `<div style='font-weight:bold;margin-bottom:5px;'>搜索历史</div>`;
    history.forEach((h, idx) => {
        html += `
        <div style='padding:4px 0;display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid #eee;'>
            <span onclick='searchHis(${idx})' style='cursor:pointer'>${h}</span>
            <span onclick='delOneHis(${idx})' style='color:red;cursor:pointer'>删除</span>
        </div>`;
    });
    html += `<button onclick='clearAllHis()' style='width:100%;margin-top:6px;padding:4px;background:#4caf50;color:white;border:none;border-radius:4px;cursor:pointer;'>清空全部</button>`;
    historyWrap.innerHTML = html;
}


function searchHis(idx) {
    searchInput.value = history[idx];
    doSearch();
}

function delOneHis(idx) {
    history.splice(idx, 1);
    localStorage.setItem("history", JSON.stringify(history));
    renderHistory();
}

function clearAllHis() {
    history = [];
    localStorage.removeItem("history");
    renderHistory();
}

searchBtn.onclick = doSearch;
searchInput.addEventListener("keydown", function (e) {
    if (e.key === "Enter") doSearch();
});
searchInput.onfocus = function () {
    renderHistory();
}
document.addEventListener("click", function (e) {
    if (!e.target.closest(".search-container")) {
        searchResult.style.display = "none";
        historyWrap.style.display = "none";
    }
});


const cartIcon = document.getElementById("cartIcon");
const cartModal = document.getElementById("cart-modal");
const closeCart = document.querySelector(".close-cart");
const cartList = document.getElementById("cart-list");
const cartTotal = document.getElementById("cart-total");

function renderCartModal() {
    if (!User.isLogin) {
        cartList.innerHTML = "<p style='text-align:center;'>请先登录！</p>";
        cartTotal.innerText = "";
        return;
    }
    if (User.cart.length === 0) {
        cartList.innerHTML = "<p style='text-align:center;'>购物车暂无图书</p>";
        cartTotal.innerText = "";
        return;
    }
    cartList.innerHTML = "";
    User.cart.forEach((item, index) => {
        let div = document.createElement("div");
        div.className = "cart-item";
        div.innerHTML = `<span>${item.name} ¥${item.price}</span><button data-index="${index}">删除</button>`;
        cartList.appendChild(div);
    });
    document.querySelectorAll(".cart-item button").forEach(btn => {
        btn.onclick = function () {
            let idx = parseInt(this.dataset.index);
            User.cart.splice(idx, 1);
            renderCartModal();
        };
    });
    let total = User.cart.reduce((sum, item) => sum + item.price, 0).toFixed(2);
    cartTotal.innerText = `合计：¥${total}`;
}

document.querySelectorAll(".addCart").forEach(btn => {
    btn.onclick = function () {
        if (!User.isLogin) {
            alert("请先登录！");
            return;
        }
        let bookName = this.dataset.name;
        let book = books.find(b => b.name === bookName);
        User.cart.push(book);
        alert(`《${bookName}》已加入购物车！`);
    };
});

cartIcon.onclick = function () {
    renderCartModal();
    cartModal.style.display = "block";
};
closeCart.onclick = function () {
    cartModal.style.display = "none";
};
window.onclick = function (event) {
    if (event.target == cartModal) {
        cartModal.style.display = "none";
    }
};

let settleBtn = document.createElement("button");
settleBtn.innerText = "立即结算";
settleBtn.style.cssText = "width:100%;padding:10px;background:#4caf50;color:#fff;border:none;border-radius:4px;margin-top:10px;cursor:pointer;";
settleBtn.onclick = function () {
    if (!User.isLogin) {
        alert("请先登录！");
        return;
    }
    if (User.cart.length === 0) {
        alert("购物车为空");
        return;
    }

    cartModal.style.display = "none";

    let payModal = document.createElement("div");
    payModal.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0,0,0,0.5);
        z-index: 9999;
        display: flex;
        align-items: center;
        justify-content: center;
    `;

    let modalBox = document.createElement("div");
    modalBox.style.cssText = `
        background: #fff;
        padding: 20px;
        border-radius: 10px;
        text-align: center;
        position: relative;
    `;

    let closeBtn = document.createElement("span");
    closeBtn.innerText = "×";
    closeBtn.style.cssText = `
        position: absolute;
        right: 10px;
        top: 5px;
        font-size: 20px;
        cursor: pointer;
    `;
    closeBtn.onclick = function () {
        document.body.removeChild(payModal);
    };

    let img = new Image();
    img.src = "img/123.jpg";
    img.style.cssText = "width: 250px; height: 250px; border-radius: 8px; object-fit: cover;";

    let tip = document.createElement("p");
    tip.innerText = "结算成功，请扫码付款";
    tip.style.cssText = "margin-top: 10px; font-weight: bold;";

    modalBox.appendChild(closeBtn);
    modalBox.appendChild(img);
    modalBox.appendChild(tip);
    payModal.appendChild(modalBox);
    document.body.appendChild(payModal);
    User.cart = [];
    renderCartModal();
}
document.querySelector("#cart-modal .modal-content").appendChild(settleBtn);