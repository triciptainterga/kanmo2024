<%@ Page Language="vb" AutoEventWireup="false" CodeBehind="auth_login.aspx.vb" Inherits="ICC.auth_login" %>

<!DOCTYPE html>

<html xmlns="http://www.w3.org/1999/xhtml">
<head runat="server">
    <meta http-equiv="X-UA-Compatible" content="IE=edge" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <meta name="description" content="" />
    <meta name="author" content="" />
    <link rel="icon" href="apps/images/favicon.ico" />

    <title>Kanmo | CRM System</title>

    <!-- Vendors Style-->
    <link rel="stylesheet" href="apps/css/vendors_css.css" />

    <!-- Style-->
    <link rel="stylesheet" href="apps/css/style.css" />
    <link rel="stylesheet" href="apps/css/skin_color.css" />
    <script src="apps/js/jquery-1.9.1.min.js"></script>
    <script src="apps/js/sweetalert.min.js"></script>
    <script>
        function modalForgot() {
            $("#modal-forgot-password").modal('show')
        }
        function SubmitForgot() {
            var TrxForgotEmail = $("#Forgot_Email").val();
            var encodedString = btoa(TrxForgotEmail);
            console.log("encodedString " + encodedString);

            if (TrxForgotEmail != '') {
                var mailformat = /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/;
                if (TrxForgotEmail.match(mailformat)) {

                    var jsonText = JSON.stringify({ tableType: 'AllWhereData', tableName: "msuser", paramQuery: "where (USERNAME='" + TrxForgotEmail + "' or EMAIL_ADDRESS='" + TrxForgotEmail + "') And NA='Y'" });
                    $.ajax({
                        type: "POST",
                        url: "apps/WebServiceGetDataMaster.asmx/GetWhereRecords",
                        data: jsonText,
                        contentType: "application/json; charset=utf-8",
                        dataType: "json",
                        success: function (data) {
                            var json = JSON.parse(data.d);
                            var i, x, resultSourceCustomer = "", jenisKelamin;
                            //listDataCustomer.empty();

                            if (json.length == 0) {
                                console.log("data not found " + i);
                                swal("Email address is not found")
                                return false

                            } else {
                                var jsonText = JSON.stringify({ TrxEmailAddress: TrxForgotEmail, TrxEncodedString: encodeData(encodedString) });
                                $.ajax({
                                    type: "POST",
                                    url: "apps/WebServiceGetDataMaster.asmx/InsertForgotPassword",
                                    data: jsonText,
                                    contentType: "application/json; charset=utf-8",
                                    dataType: "json",
                                    success: function (data) {

                                        var json = JSON.parse(data.d);
                                        var i, x = "";
                                        var result = "";
                                        console.log("forgot password : " + jsonText)

                                        for (i = 0; i < json.length; i++) {
                                            if (json[i].Result == "True") {
                                                swal("Success, Please check your email")
                                                $("#modal-forgot-password").modal('hide')
                                            } else {
                                                swal(json[i].TrxmsgSystem)
                                                return false;
                                            }
                                        }

                                    },
                                    error: function (xmlHttpRequest, textStatus, errorThrown) {
                                        console.log(xmlHttpRequest.responseText);
                                        console.log(textStatus);
                                        console.log(errorThrown);
                                    }
                                });


                                $("#Forgot_Email").val("");
                            }

                        },
                        error: function (xmlHttpRequest, textStatus, errorThrown) {
                            console.log(xmlHttpRequest.responseText);
                            console.log(textStatus);
                            console.log(errorThrown);
                        }
                    })

                }
                else {
                    swal("Format email address is not valid")
                    return false
                }

            } else {
                swal("email address is not empty")
                return false
            }
        }
    </script>
    <script>
        function encodeData(s) {
            return encodeURIComponent(s).replace(/\-/g, "%2D").replace(/\_/g, "%5F").replace(/\./g, "%2E").replace(/\!/g, "%21").replace(/\~/g, "%7E").replace(/\*/g, "%2A").replace(/\'/g, "%27").replace(/\(/g, "%28").replace(/\)/g, "%29");
        }
        function refreshCaptcha() {
            var img = document.getElementById("imgCaptcha");
            if (img) {
                img.src = "CaptchaHandler.ashx?t=" + new Date().getTime();
            }
        }
    </script>
    <style>
        html, body {
            height: 100%;
            margin: 0;
        }
        body.login-page-body {
            min-height: 100vh !important;
            height: 100vh !important;
            display: flex !important;
            align-items: center !important;
            justify-content: center !important;
            padding: 24px 16px !important;
            margin: 0 !important;
        }
        .login-wrapper {
            width: 100%;
            max-width: 400px;
        }
        .login-card {
            background: rgba(255, 255, 255, 0.14);
            backdrop-filter: blur(12px);
            -webkit-backdrop-filter: blur(12px);
            border: 1px solid rgba(255, 255, 255, 0.25);
            border-radius: 16px;
            box-shadow: 0 16px 40px rgba(0, 0, 0, 0.18);
            padding: 36px 32px 32px;
        }
        .login-logo {
            text-align: center;
            margin-bottom: 28px;
        }
        .login-logo img {
            max-width: 220px;
            height: auto;
        }
        .login-card .input-group-text {
            background: rgba(255, 255, 255, 0.1) !important;
            border: 1px solid rgba(255, 255, 255, 0.35);
            border-right: none;
            color: #ffffff;
            width: 42px;
            justify-content: center;
            border-radius: 8px 0 0 8px;
        }
        .login-card .form-control {
            height: 44px;
            background: rgba(255, 255, 255, 0.08) !important;
            border: 1px solid rgba(255, 255, 255, 0.35);
            color: #ffffff !important;
            border-radius: 0 8px 8px 0;
            font-size: 14px;
        }
        .login-card .form-control::placeholder {
            color: rgba(255, 255, 255, 0.75);
        }
        .login-card .form-control:focus {
            background: rgba(255, 255, 255, 0.15) !important;
            border-color: rgba(255, 255, 255, 0.8);
            box-shadow: 0 0 0 2px rgba(255, 255, 255, 0.15);
        }
        .captcha-row {
            display: flex;
            align-items: center;
            gap: 10px;
            margin-bottom: 12px;
        }
        .captcha-img {
            flex: 1;
            width: 100%;
            height: 46px;
            object-fit: fill;
            border-radius: 8px;
            border: 1px solid rgba(255, 255, 255, 0.45);
            background: #eef5f1;
        }
        .captcha-refresh-btn {
            height: 46px;
            width: 46px;
            display: inline-flex;
            align-items: center;
            justify-content: center;
            border-radius: 8px;
            border: 1px solid rgba(255, 255, 255, 0.45);
            background: rgba(255, 255, 255, 0.12);
            color: #ffffff;
            cursor: pointer;
            transition: background 0.2s ease, transform 0.2s ease;
        }
        .captcha-refresh-btn:hover {
            background: rgba(255, 255, 255, 0.25);
            color: #ffffff;
        }
        .login-actions {
            display: flex;
            justify-content: flex-end;
            margin-bottom: 18px;
            font-size: 13px;
        }
        .btn-signin {
            width: 100%;
            height: 44px;
            border-radius: 10px;
            font-weight: 600;
            letter-spacing: 0.8px;
            box-shadow: 0 6px 16px rgba(255, 76, 82, 0.35);
            transition: transform 0.15s ease, box-shadow 0.15s ease;
        }
        .btn-signin:hover {
            transform: translateY(-1px);
            box-shadow: 0 8px 20px rgba(255, 76, 82, 0.45);
        }
    </style>
	<link rel="icon" type="image/png" href="https://kanmogroup.com/images/favicon/favicon-96x96.png" sizes="96x96">
</head>
<body class="hold-transition theme-success bg-gradient-success login-page-body">
    <div id="example2xx" class="login-wrapper">
        <div class="login-card">
            <div class="login-logo">
                <img src="logoapps/logokanmo.png" alt="Kanmo Group" />
            </div>
            <form id="form1" runat="server">
                <div class="form-group mb-3">
                    <div class="input-group">
                        <div class="input-group-prepend">
                            <span class="input-group-text"><i class="ti-user"></i></span>
                        </div>
                        <input type="text" runat="server" class="form-control" id="Login_Username" placeholder="Username" />
                    </div>
                </div>
                <div class="form-group mb-3">
                    <div class="input-group">
                        <div class="input-group-prepend">
                            <span class="input-group-text"><i class="ti-lock"></i></span>
                        </div>
                        <input type="password" runat="server" class="form-control" id="Login_Password" placeholder="Password" />
                    </div>
                </div>
                <div class="form-group mb-3">
                    <div class="captcha-row">
                        <img id="imgCaptcha" src="CaptchaHandler.ashx" alt="Security Captcha" class="captcha-img" />
                        <button type="button" class="captcha-refresh-btn" onclick="refreshCaptcha()" title="Refresh Security Code">
                            <i class="ti-reload"></i>
                        </button>
                    </div>
                    <div class="input-group">
                        <div class="input-group-prepend">
                            <span class="input-group-text"><i class="ti-shield"></i></span>
                        </div>
                        <input type="text" runat="server" class="form-control" id="Login_Captcha" maxlength="6" autocomplete="off" placeholder="Enter Security Code" />
                    </div>
                </div>
                <div class="login-actions">
                    <a href="#" class="text-white hover-warning" onclick="modalForgot()"><i class="ion ion-locked mr-1"></i> Forgot password?</a>
                </div>
                <button type="submit" id="Login_ButtonSubmit" runat="server" class="btn btn-danger btn-signin">SIGN IN</button>
            </form>
            <div class="alert alert-danger alert-dismissible mt-3 mb-0" runat="server" id="Login_NotifErr" visible="false">
                <button type="button" class="close" data-dismiss="alert" aria-hidden="true">&times;</button>
                <h5 class="mb-1"><i class="icon fa fa-ban"></i> Alert!</h5>
                <div class="text-center"><span runat="server" id="Login_NotifErrMsg">Your username or password is incorrect, Try again</span></div>
            </div>
        </div>
        <div class="modal modal-right fade" id="modal-forgot-password" tabindex="-1">
            <div class="modal-dialog">
                <div class="modal-content">
                    <div class="modal-header">
                        <h5 class="modal-title">Form Forgot Password</h5>
                        <button type="button" class="close" data-dismiss="modal">
                            <span aria-hidden="true">&times;</span>
                        </button>
                    </div>
                    <div class="modal-body">
                        <div class="row">
                            <div class="col-md-12">
                                <div class="form-group">
                                    <label>Email Address</label>
                                    <input type="text" class="form-control" id="Forgot_Email" name="Forgot_Email" placeholder="Email Address" />
                                </div>
                            </div>
                        </div>
                    </div>
                    <div class="modal-footer modal-footer-uniform">
                        <button type="button" class="btn btn-rounded btn-danger" data-dismiss="modal">Cancel</button>
                        <a href="#" class="btn btn-rounded btn-primary float-right" onclick="SubmitForgot()" id="Post_ForgotPassword">Submit</a>
                    </div>
                </div>
            </div>
        </div>
    </div>

    <!-- Vendor JS -->
    <script src="apps/js/vendors.min.js"></script>
    <script src="assets/vendor_components/jquery-toast-plugin-master/src/jquery.toast.js"></script>

    <!-- Chat Bot Admin App -->
    <script src="apps/js/template.js"></script>
    <script src="apps/js/demo.js"></script>
    <script src="apps/js/pages/toastr.js"></script>
    <script src="apps/js/pages/notification.js"></script>
</body>
</html>
