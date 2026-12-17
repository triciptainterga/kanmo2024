Imports System
Imports System.Drawing
Imports System.Drawing.Drawing2D
Imports System.Drawing.Imaging
Imports System.Security.Cryptography
Imports System.Web
Imports System.Web.SessionState

Public Class CaptchaHandler
    Implements IHttpHandler, IRequiresSessionState

    Private Const CaptchaChars As String = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"
    Private Const CaptchaLength As Integer = 6

    Public Sub ProcessRequest(ByVal context As HttpContext) Implements IHttpHandler.ProcessRequest
        Dim captchaCode As String = GenerateRandomCode(CaptchaLength)
        context.Session("CaptchaCode") = captchaCode
        context.Session("CaptchaCreatedAt") = DateTime.UtcNow

        context.Response.Cache.SetCacheability(HttpCacheability.NoCache)
        context.Response.Cache.SetNoStore()
        context.Response.Cache.SetExpires(DateTime.UtcNow.AddMinutes(-1))
        context.Response.AppendHeader("Pragma", "no-cache")
        context.Response.ContentType = "image/png"

        Using bmp As New Bitmap(280, 48)
            Using g As Graphics = Graphics.FromImage(bmp)
                g.SmoothingMode = SmoothingMode.AntiAlias
                g.TextRenderingHint = Drawing.Text.TextRenderingHint.AntiAlias

                ' Gradient background
                Dim rect As New Rectangle(0, 0, bmp.Width, bmp.Height)
                Using bgBrush As New LinearGradientBrush(rect, Color.FromArgb(240, 245, 242), Color.FromArgb(218, 232, 224), 45.0F)
                    g.FillRectangle(bgBrush, rect)
                End Using

                Dim rnd As New Random(Guid.NewGuid().GetHashCode())

                ' Background noise lines
                For i As Integer = 0 To 7
                    Using pen As New Pen(Color.FromArgb(120, rnd.Next(60, 150), rnd.Next(80, 160), rnd.Next(70, 150)), 1.5F)
                        g.DrawLine(pen, rnd.Next(0, bmp.Width), rnd.Next(0, bmp.Height), rnd.Next(0, bmp.Width), rnd.Next(0, bmp.Height))
                    End Using
                Next

                ' Draw each character with slight rotation and offset
                Dim fontNames As String() = {"Arial", "Verdana", "Georgia", "Tahoma"}
                For i As Integer = 0 To captchaCode.Length - 1
                    Dim ch As String = captchaCode(i).ToString()
                    Dim fontName As String = fontNames(rnd.Next(fontNames.Length))
                    Dim fontSize As Single = rnd.Next(20, 24)
                    Dim angle As Single = rnd.Next(-16, 17)
                    Dim x As Single = 24 + (i * 40) + rnd.Next(-3, 4)
                    Dim y As Single = 8 + rnd.Next(-2, 5)

                    Using font As New Font(fontName, fontSize, FontStyle.Bold)
                        Using textBrush As New SolidBrush(Color.FromArgb(rnd.Next(15, 65), rnd.Next(45, 95), rnd.Next(35, 85)))
                            g.TranslateTransform(x, y)
                            g.RotateTransform(angle)
                            g.DrawString(ch, font, textBrush, 0, 0)
                            g.ResetTransform()
                        End Using
                    End Using
                Next

                ' Foreground noise dots
                For i As Integer = 0 To 100
                    Dim dotX As Integer = rnd.Next(0, bmp.Width)
                    Dim dotY As Integer = rnd.Next(0, bmp.Height)
                    bmp.SetPixel(dotX, dotY, Color.FromArgb(rnd.Next(80, 180), rnd.Next(80, 180), rnd.Next(80, 180)))
                Next
            End Using

            bmp.Save(context.Response.OutputStream, ImageFormat.Png)
        End Using
    End Sub

    Private Function GenerateRandomCode(ByVal length As Integer) As String
        Dim data As Byte() = New Byte(length - 1) {}
        Using rng As New RNGCryptoServiceProvider()
            rng.GetBytes(data)
        End Using

        Dim chars As Char() = New Char(length - 1) {}
        For i As Integer = 0 To length - 1
            chars(i) = CaptchaChars(data(i) Mod CaptchaChars.Length)
        Next
        Return New String(chars)
    End Function

    Public ReadOnly Property IsReusable As Boolean Implements IHttpHandler.IsReusable
        Get
            Return False
        End Get
    End Property
End Class
