$(document).ready(function () {
    DropdownFullfillment();
    DataTableFulfillmentLocation();

    Dropdownsubsidiry()
    $("#LoaderPage").hide();
});


function Dropdownsubsidiry() {
    var ComboFullfillment = $('#Subsidiary');
    $.ajax({
        type: "POST",
        url: "asmx/TrmProductName.asmx/TableProductName",
        data: "{TrxUserName: '" + $("#hd_sessionLogin").val() + "'}",
        contentType: "application/json; charset=utf-8",
        dataType: "json",
        success: function (data) {
            var json = JSON.parse(data.d);
            var i, x, resultFullfillment = "";

            ComboFullfillment.empty();
            ComboFullfillment.append('<option value="">Select</option>');
            for (i = 0; i < json.length; i++) {

                resultFullfillment = '<option value="' + json[i].Product_Name + '">' + json[i].Product_Name + '</option>';
                ComboFullfillment.append(resultFullfillment);

            }

        },
        error: function (xmlHttpRequest, textStatus, errorThrown) {
            console.log(xmlHttpRequest.responseText);
            console.log(textStatus);
            console.log(errorThrown);
        }
    })
}



function onStoreCode(element) {
    var value = element.value;
    var text = element.options[element.selectedIndex].text;

    var Subsidiary = $("#Subsidiary").val()
    var Fullfillment = $("#ComboFullfillment").val()

    $.ajax({
        type: "POST",

        url: "asmx/TrmMailSystem.asmx/UIDESK_TrmMasterDropdown",
        data: "{TrxID: '" + value + "', TrxEvent: '" + Subsidiary + "', TrxUserName: '" + Fullfillment + "', TrxAction: 'UIDESK200'}",
        contentType: "application/json; charset=utf-8",
        dataType: "json",
        success: function (data) {
            var json = JSON.parse(data.d);
            var i, x, resultFullfillment = "";



            //$("#Store_Code").val("")
            //$("#Store_Ticketig_UI_Desk").val("")

            ddlStoreCode.empty();
            ddlStoreCode.append('<option value="">Select</option>');
            for (i = 0; i < json.length; i++) {

                resultFullfillment = '<option value="' + json[i].storeCode + '">' + json[i].storeCode + '</option>';
                ddlStoreCode.append(resultFullfillment);

            }
            //for (i = 0; i < json.length; i++) {

            //    $("#Store_Code").val(json[i].storeCode)
            //    $("#Store_Ticketig_UI_Desk").val(json[i].storeName)


            //}

        },
        error: function (xmlHttpRequest, textStatus, errorThrown) {
            console.log(xmlHttpRequest.responseText);
            console.log(textStatus);
            console.log(errorThrown);
        }
    })
}
function onFullfillmentChange(element) {
    var value = element.value;
    var text = element.options[element.selectedIndex].text;

    var Fullfillment = $("#Subsidiary").val()
    var ddlStoreCode = $("#Store_Code")
    
    $.ajax({
        type: "POST",
    
        url: "asmx/TrmMailSystem.asmx/UIDESK_TrmMasterDropdown",
        data: "{TrxID: '" + text + "', TrxEvent: 'DROPDOWN', TrxUserName: '', TrxAction: 'UIDESK200'}",
        contentType: "application/json; charset=utf-8",
        dataType: "json",
        success: function (data) {
            var json = JSON.parse(data.d);
            var i, x, resultFullfillment = "";

           
            
                //$("#Store_Code").val("")
                //$("#Store_Ticketig_UI_Desk").val("")
          
            ddlStoreCode.empty();
            ddlStoreCode.append('<option value="">Select</option>');
            for (i = 0; i < json.length; i++) {

                resultFullfillment = '<option value="' + json[i].storeCode + '">' + json[i].storeName + '</option>';
                ddlStoreCode.append(resultFullfillment);

            }

           
            //for (i = 0; i < json.length; i++) {

            //    $("#Store_Code").val(json[i].storeCode)
            //    $("#Store_Ticketig_UI_Desk").val(json[i].storeName)
               

            //}

        },
        error: function (xmlHttpRequest, textStatus, errorThrown) {
            console.log(xmlHttpRequest.responseText);
            console.log(textStatus);
            console.log(errorThrown);
        }
    })
}


function onFullfillment(text) {

    var ddlStoreCode = $("#Store_Code");

    return $.ajax({
        type: "POST",
        url: "asmx/TrmMailSystem.asmx/UIDESK_TrmMasterDropdown",
        data: JSON.stringify({
            TrxID: text,
            TrxEvent: 'DROPDOWN',
            TrxUserName: '',
            TrxAction: 'UIDESK200'
        }),
        contentType: "application/json; charset=utf-8",
        dataType: "json",

        success: function (data) {
            var json = JSON.parse(data.d);

            ddlStoreCode.empty();
            ddlStoreCode.append('<option value="">Select</option>');

            for (var i = 0; i < json.length; i++) {
                ddlStoreCode.append(
                    $('<option>', {
                        value: json[i].storeCode,
                        text: json[i].storeName
                    })
                );
            }
        },

        error: function (xhr, status, error) {
            console.error("Error dropdown Store_Code:", xhr.responseText);
        }
    });
}




function DataTableFulfillmentLocation() {
    var myTable = $('#TableFulfillmentLocation').DataTable({
        columnDefs: [
            {
                targets: -1, // kolom terakhir (action column)
                orderable: false,
                searchable: false,
                render: function (data, type, row, meta) {
                    return data;
                }
            }
        ]
    });
    $.ajax({
        type: "POST",
        url: "asmx/Crm_Trm_FulfillmentLocation.asmx/CreateFullfilmentLocation",
        data: JSON.stringify({
            ID: '0',
            Type: '0',
            Store_Code: '0',
            Subsidiary: '0',
            Store_Ticketig_UI_Desk: '0',
            userName: $("#hd_sessionLogin").val(),
            Action: 'TABLE'
        }),
        contentType: "application/json; charset=utf-8",
        dataType: "json",
        success: function (data) {
            var json = JSON.parse(data.d);

            myTable.clear().draw();
            for (var i = 0; i < json.length; i++) {
                var row = json[i];
                var milis = parseInt(row.Date_Create?.replace("/Date(", "").replace(")/", "")) || null;
                var displayDate = milis ? new Date(milis).toLocaleDateString("en-GB") + ' ' + new Date(milis).toLocaleTimeString("en-GB") : '-';

                var actionHtml = `
                    <div class='dropdown'>
                        <a data-toggle='dropdown' href='#'><i class='ti-more-alt rotate-90 text-black'></i></a>
                        <div class='dropdown-menu dropdown-menu-right'>
                            <a class='dropdown-item' href='#' onclick="showUpdate('${row.ID}')"><i class='fa fa-pencil'></i> Edit</a>
                            <a class='dropdown-item' href='#' onclick="showDelete('${row.ID}')"><i class='fa fa-trash-o'></i> Delete</a>
                        </div>
                    </div>`;

                myTable.row.add([
                    row.ID,
                    row.TypeName || '-',
                    row.Store_Code || '-',
                    row.Subsidiary || '-',
                    row.Store_Ticketig_UI_Desk || '-',
                    actionHtml
                ]).draw(false);
            }

        },
        error: function (xhr, status, error) {
            console.error("Error:", xhr.responseText);
        }
    });

}
function DropdownFullfillment() {
    var ComboFullfillment = $('#ComboFullfillment');
    $.ajax({
        type: "POST",
        url: "asmx/Crm_Trm_FulfillmentLocation.asmx/CreateFullfilmentLocation",
        data: JSON.stringify({
            ID: '0',
            Type: '0',
            Store_Code: '0',
            Subsidiary: '0',
            Store_Ticketig_UI_Desk: '0',
            userName: $("#hd_sessionLogin").val(),
            Action: 'DROPDOWN'
        }),
        contentType: "application/json; charset=utf-8",
        dataType: "json",
        success: function (data) {
            var json = JSON.parse(data.d);
            var i, x, resultFullfillment = "";

            ComboFullfillment.empty();
            ComboFullfillment.append('<option value="">Select</option>');
            for (i = 0; i < json.length; i++) {

                resultFullfillment = '<option value="' + json[i].ID + '">' + json[i].StatusName + '</option>';
                ComboFullfillment.append(resultFullfillment);

            }

        },
        error: function (xmlHttpRequest, textStatus, errorThrown) {
            console.log(xmlHttpRequest.responseText);
            console.log(textStatus);
            console.log(errorThrown);
        }
    })
}

function loadFullfillment() {
    $.ajax({
        type: "POST",
        url: "asmx/Crm_Trm_FulfillmentLocation.asmx/CreateFullfilmentLocation",
        data: JSON.stringify({
            ID: $("#ContentPlaceHolder1_TrxID").val(),
            Type: '0',
            Store_Code: '0',
            Subsidiary: '0',
            Store_Ticketig_UI_Desk: '0',
            userName: $("#hd_sessionLogin").val(),
            Action: 'SELECT'
        }),
        contentType: "application/json; charset=utf-8",
        dataType: "json",

        success: function (data) {
            var json = JSON.parse(data.d);

            if (json && json.length > 0) {
                var item = json[0];

                $("#ComboFullfillment").val(item.Type);
                $("#Subsidiary").val(item.Subsidiary);
                $("#Store_Ticketig_UI_Desk").val(item.Store_Ticketig_UI_Desk);

                onFullfillment(item.TypeName).done(function () {
                    $("#Store_Code").val(String(item.Store_Code).trim());

                    console.log("Store_Code database:", item.Store_Code);
                    console.log("Store_Code dropdown:", $("#Store_Code").val());
                });
            }
        },

        error: function (xhr, status, error) {
            console.error(xhr.responseText, status, error);
        }
    });
}

function ActionSimpan() {
    const type = $("#ComboFullfillment").val();
    const storeCode = $("#Store_Code").val();
    const subsidiary = $("#Subsidiary").val();
    //const storeTicketing = $("#Store_Ticketig_UI_Desk").val();
    const storeTicketing = $("#Store_Code option:selected").text(); // Ambil text
    const userCreate = $("#hd_sessionLogin").val(); // Assuming the logged-in user
    const regex = /^[\u2019a-zA-ZÀ-ÿ0-9\s\\-]+$/;

    if (!type) {
        swal("Type is empty");
        return false;
    }

    if (!storeCode) {
        swal("Store Code is empty");
        return false;
    }

    if (!subsidiary) {
        swal("Subsidiary is empty");
        return false;
    }

    if (!storeTicketing) {
        swal("Store Ticketing is empty");
        return false;
    }

    if (!regex.test(userCreate)) {
        swal('', 'Data has been blocked', 'error');
        return false;
    }

    swal({
        title: "Do you want to process?",
        icon: "warning",
        buttons: true,
        dangerMode: true,
    }).then((willSave) => {
        if (willSave) {
            const formData = JSON.stringify({
                ID:"0",
                Type: type,
                Store_Code: storeCode,
                Subsidiary: subsidiary,
                Store_Ticketig_UI_Desk: storeTicketing,
                userName: userCreate,
                Action: "CREATE"
            });

            $.ajax({
                url: "asmx/Crm_Trm_FulfillmentLocation.asmx/CreateFullfilmentLocation",
                method: "POST",
                contentType: "application/json; charset=utf-8",
                dataType: "json",
                data: formData,
                success: function () {
                    swal("Success", "Data inserted successfully", { icon: "success" }).then(function () {
                        location.reload();
                    });
                },
                error: function (xhr, textStatus, errorThrown) {
                    console.error("Error:", xhr.responseText, textStatus, errorThrown);
                    console.log(xmlHttpRequest.responseText);
                    console.log(textStatus);
                    console.log(errorThrown);

                    swal("Failed", "There was an error processing your request", { icon: "error" }).then(function () {
                        location.reload();
                    });
                }
            });
        }
    });
}
function ActionUpdate() {
    const id = $("#ContentPlaceHolder1_TrxID").val(); // hidden field untuk simpan ID yang mau di-update
    const type = $("#ComboFullfillment").val();
    const storeCode = $("#Store_Code").val();
    const subsidiary = $("#Subsidiary").val();
    const storeTicketing = $("#Store_Ticketig_UI_Desk").val();
    const userCreate = $("#hd_sessionLogin").val();
    const regex = /^[\u2019a-zA-ZÀ-ÿ0-9\s\\-]+$/;

    if (!id) return swal("ID tidak ditemukan.");
    if (!type) return swal("Type is empty");
    if (!storeCode) return swal("Store Code is empty");
    if (!subsidiary) return swal("Subsidiary is empty");
    if (!storeTicketing) return swal("Store Ticketing is empty");
    if (!regex.test(userCreate)) {
        return swal('', 'Data tidak valid', 'error');
    }

    swal({
        title: "Are you sure you want to update this data?",
        icon: "warning",
        buttons: true,
        dangerMode: true,
    }).then((confirmUpdate) => {
        if (!confirmUpdate) return;

        const formData = JSON.stringify({
            ID: id,
            Type: type,
            Store_Code: storeCode,
            Subsidiary: subsidiary,
            Store_Ticketig_UI_Desk: storeTicketing,
            userName: userCreate,
            Action: "UPDATE"
        });

        $.ajax({
            url: "asmx/Crm_Trm_FulfillmentLocation.asmx/CreateFullfilmentLocation",
            method: "POST",
            contentType: "application/json; charset=utf-8",
            dataType: "json",
            data: formData,
            success: function () {
                swal("Success", "Data updated successfully", { icon: "success" }).then(function () {
                    location.reload();
                });
            },
            error: function (xhr, textStatus, errorThrown) {
                console.error("AJAX Error:", xhr.responseText || textStatus, errorThrown);
                swal("Failed", "Update failed. Please try again.", { icon: "error" }).then(function () {
                    location.reload();
                });
            }
        });
    });
}
function ActionDelete() {
    const id = $("#ContentPlaceHolder1_TrxID").val(); // hidden field untuk simpan ID yang mau di-update
    const type = $("#ComboFullfillment").val();
    const storeCode = $("#Store_Code").val();
    const subsidiary = $("#Subsidiary").val();
    const storeTicketing = $("#Store_Ticketig_UI_Desk").val();
    const userCreate = $("#hd_sessionLogin").val();
    const regex = /^[\u2019a-zA-ZÀ-ÿ0-9\s\\-]+$/;

    if (!id) return swal("ID tidak ditemukan.");
    if (!type) return swal("Type is empty");
    if (!storeCode) return swal("Store Code is empty");
    if (!subsidiary) return swal("Subsidiary is empty");
    if (!storeTicketing) return swal("Store Ticketing is empty");
    if (!regex.test(userCreate)) {
        return swal('', 'Data tidak valid', 'error');
    }

    swal({
        title: "Are you sure you want to delete this data?",
        icon: "warning",
        buttons: true,
        dangerMode: true,
    }).then((confirmUpdate) => {
        if (!confirmUpdate) return;

        const formData = JSON.stringify({
            ID: id,
            Type: type,
            Store_Code: storeCode,
            Subsidiary: subsidiary,
            Store_Ticketig_UI_Desk: storeTicketing,
            userName: userCreate,
            Action: "DELETE"
        });

        $.ajax({
            url: "asmx/Crm_Trm_FulfillmentLocation.asmx/CreateFullfilmentLocation",
            method: "POST",
            contentType: "application/json; charset=utf-8",
            dataType: "json",
            data: formData,
            success: function () {
                swal("Success", "Data delete successfully", { icon: "success" }).then(function () {
                    location.reload();
                });
            },
            error: function (xhr, textStatus, errorThrown) {
                console.error("AJAX Error:", xhr.responseText || textStatus, errorThrown);
                swal("Failed", "Update failed. Please try again.", { icon: "error" }).then(function () {
                    location.reload();
                });
            }
        });
    });
}
function showAdd() {
    $("#ContentPlaceHolder1_TrxID").val("");
    $("#ModalChannel").modal('show');
    $("#Simpan").css("display", "block");
    $("#Update").css("display", "none");
    $("#Delete").css("display", "none");
}
function showUpdate(id) {
    $("#ModalChannel").modal('show');
    $("#Simpan").css("display", "none");
    $("#Update").css("display", "block");
    $("#Delete").css("display", "none");
    $("#ContentPlaceHolder1_TrxID").val(id);
    loadFullfillment();
}
function showDelete(id) {
    $("#ModalChannel").modal('show');
    $("#Simpan").css("display", "none");
    $("#Update").css("display", "none");
    $("#Delete").css("display", "block");
    $("#ContentPlaceHolder1_TrxID").val(id);
    loadFullfillment();
}


//function DropdownFulfillment() {
//    var ComboFulfillmentText = $("#Ticket_UserStatus").find("option:selected").text();
//    var ComboFulfillmentValue = $("#Ticket_UserStatus").val();
//    var ComboFullfillmentLocation = $('#Ticket_FullfillmentLocation');
//    $.ajax({
//        type: "POST",
//        url: "asmx/Crm_Trm_FulfillmentLocation.asmx/CreateFullfilmentLocation",
//        data: JSON.stringify({
//            ID: ComboFulfillmentValue,
//            Type: '0',
//            Store_Code: '0',
//            Subsidiary: '0',
//            Store_Ticketig_UI_Desk: '0',
//            userName: $("#hd_sessionLogin").val(),
//            Action: 'ONCHANGE'
//        }),
//        contentType: "application/json; charset=utf-8",
//        dataType: "json",
//        success: function (data) {
//            var json = JSON.parse(data.d);
//            var i, x, resultFullfillmentLocation = "";

//            ComboFullfillmentLocation.empty();
//            ComboFullfillmentLocation.append('<option value="">Select</option>');
//            for (i = 0; i < json.length; i++) {

//                resultFullfillmentLocation = '<option value="' + json[i].ID + '">' + json[i].Store_Ticketig_UI_Desk + '</option>';
//                ComboFullfillmentLocation.append(resultFullfillmentLocation);

//            }

//        },
//        error: function (xmlHttpRequest, textStatus, errorThrown) {
//            console.log(xmlHttpRequest.responseText);
//            console.log(textStatus);
//            console.log(errorThrown);
//        }
//    })
//}