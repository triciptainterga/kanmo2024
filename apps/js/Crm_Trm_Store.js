$(document).ready(function () {
    DropdownFullfillment();
    DataTableStore();
    $("#LoaderPage").hide();
});
function DataTableStore() {
    var myTable = $('#TableStore').DataTable({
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
       
        url: "asmx/TrmMailSystem.asmx/UIDESK_TrmMasterDropdown",
        data: "{TrxID: '', TrxEvent: '', TrxUserName: '', TrxAction: 'UIDESK200'}",


       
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
                            <a class='dropdown-item' href='#' onclick="showUpdate('${row.Id}')"><i class='fa fa-pencil'></i> Edit</a>
                            <a class='dropdown-item' href='#' onclick="showDelete('${row.Id}')"><i class='fa fa-trash-o'></i> Delete</a>
                        </div>
                    </div>`;

                myTable.row.add([
                    row.Id,
                    row.StatusName || '-',
                    row.StoreCode || '-',
                    row.StoreName || '-',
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

                resultFullfillment = '<option value="' + json[i].StatusName + '">' + json[i].StatusName + '</option>';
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
      
        url: "asmx/TrmMailSystem.asmx/UIDESK_TrmMasterDropdown",
        data: "{TrxID: '" + $("#ContentPlaceHolder1_TrxID").val() + "', TrxEvent: 'SELECT', TrxUserName: '', TrxAction: 'UIDESK200'}",
       
        contentType: "application/json; charset=utf-8",
        dataType: "json",
        success: function (data) {
            var json = JSON.parse(data.d);

            if (json && json.length > 0) {
                var item = json[0]; // Ambil baris pertama
                console.log("Data fetched:", item);

                $("#ComboFullfillment").val(item.StatusName);
                $("#Store_Code").val(item.StoreCode);
                $("#Store_Ticketig").val(item.StoreName);
            } else {
                console.warn("No data returned or array empty.");
            }
        },
        error: function (xhr, status, error) {
            console.log("Error occurred: ", error);  // Menyediakan informasi error lebih jelas
        }
    })
}
function ActionSimpan() {
    const type = $("#ComboFullfillment").val();
    const storeCode = $("#Store_Code").val();
    const storeTicketing = $("#Store_Ticketig").val();
    const userCreate = $("#hd_sessionLogin").val(); // Assuming the logged-in user
    
    if (!type) {
        swal("Type is empty");
        return false;
    }

    if (!storeCode) {
        swal("Store Code is empty");
        return false;
    }

    

    if (!storeTicketing) {
        swal("Store Ticketing is empty");
        return false;
    }

   

    swal({
        title: "Do you want to process?",
        icon: "warning",
        buttons: true,
        dangerMode: true,
    }).then((willSave) => {
        if (willSave) {
            

            $.ajax({
              
                url: "asmx/TrmMailSystem.asmx/UIDESK_TrmMasterDropdown",
                data: "{TrxID: '" + type + "', TrxEvent: '" + storeCode + "', TrxUserName: '" + storeTicketing +"', TrxAction: 'UIDESK201'}",
               
                method: "POST",
                contentType: "application/json; charset=utf-8",
                dataType: "json",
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
   
    const storeTicketing = $("#Store_Ticketig").val();
    const userCreate = $("#hd_sessionLogin").val();
  

    if (!id) return swal("ID tidak ditemukan.");
    if (!type) return swal("Type is empty");
    if (!storeCode) return swal("Store Code is empty");
    
    if (!storeTicketing) return swal("Store Ticketing is empty");
    

    swal({
        title: "Are you sure you want to update this data?",
        icon: "warning",
        buttons: true,
        dangerMode: true,
    }).then((confirmUpdate) => {
        if (!confirmUpdate) return;

        

        $.ajax({
            url: "asmx/TrmMailSystem.asmx/UIDESK_TrmMasterDropdown",
            data: "{TrxID:'" + id + "-" + type + "', TrxEvent: '" + storeCode + "', TrxUserName: '" + storeTicketing + "', TrxAction: 'UIDESK202'}",
            method: "POST",
            contentType: "application/json; charset=utf-8",
            dataType: "json",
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
 
    if (!id) return swal("ID tidak ditemukan.");
    

    swal({
        title: "Are you sure you want to delete this data?",
        icon: "warning",
        buttons: true,
        dangerMode: true,
    }).then((confirmUpdate) => {
        if (!confirmUpdate) return;

        
        $.ajax({
            url: "asmx/TrmMailSystem.asmx/UIDESK_TrmMasterDropdown",
            data: "{TrxID:'" + id +  "', TrxEvent: 'DELETE', TrxUserName: '', TrxAction: 'UIDESK200'}",
            method: "POST",
            contentType: "application/json; charset=utf-8",
            dataType: "json",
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