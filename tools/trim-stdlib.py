import sys, zipfile
src, dst = sys.argv[1], sys.argv[2]
# Bỏ các gói stdlib lớn mà engine Tử Vi không dùng tới (không đụng mạng, email, XML, test, đa tiến trình...).
DROP_PKG = {"unittest", "email", "xml", "xmlrpc", "multiprocessing", "ctypes", "wsgiref", "http", "tomllib",
            "__phello__", "sqlite3", "lib2to3", "idlelib", "pydoc_data", "tkinter", "turtledemo", "ensurepip",
            "venv", "distutils", "curses", "dbm", "test", "site-packages"}
DROP_MOD = {"pydoc.py", "turtle.py", "doctest.py", "mailbox.py", "imaplib.py", "smtplib.py", "nntplib.py",
            "ftplib.py", "poplib.py", "telnetlib.py", "_pydecimal.py", "pickletools.py", "mailcap.py",
            "webbrowser.py", "cgi.py", "cgitb.py", "smtpd.py", "aifc.py", "sunau.py", "wave.py", "chunk.py",
            "audioop.py", "imghdr.py", "sndhdr.py", "xdrlib.py", "nturl2path.py", "_pyio.py", "pdb.py",
            "bdb.py", "trace.py", "tabnanny.py", "pyclbr.py", "zipapp.py", "msilib", "optparse.py"}
keep = drop = 0
with zipfile.ZipFile(src) as zi, zipfile.ZipFile(dst, "w", zipfile.ZIP_DEFLATED, compresslevel=9) as zo:
    for info in zi.infolist():
        top = info.filename.split("/")[0]
        if top in DROP_PKG or top in DROP_MOD:
            drop += info.file_size; continue
        keep += info.file_size
        data = zi.read(info)
        zo.writestr(info, data, compress_type=info.compress_type)
print(f"kept {keep} dropped {drop}")
