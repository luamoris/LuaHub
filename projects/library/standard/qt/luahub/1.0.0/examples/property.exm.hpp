/*

:::::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::

   MODEL: DocumentState

   Publishes an observable title.

   PUBLIC
   DocumentState(QObject *parent = nullptr): Creates the state owner.
   QString title() const: Returns the title.
   void setTitle(const QString &title): Updates the title.
   void titleChanged(): Reports a changed title.

:::::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::

*/


#pragma once

// ########## EXTERNAL
#include <QObject>
#include <QString>
#include <QtQml/qqmlregistration.h>


/* ::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::: */


/** Owns an observable document title on its QObject thread. */
class DocumentState : public QObject
{

   Q_OBJECT
   QML_ELEMENT
   Q_PROPERTY(QString title READ title WRITE setTitle NOTIFY titleChanged)

public:

   /**
    * Creates the state owner.
    * @param parent Owning parent, or nullptr for caller-managed lifetime.
    */
   explicit DocumentState(QObject *parent = nullptr)
      : QObject(parent)
   {}


   /**
    * Returns the current title.
    * @return A value copy of the current title.
    */
   QString title() const
   {

      return title_;

   }


   /**
    * Updates the title and notifies observers when it changes.
    * @param title New title value; an empty value is permitted.
    */
   void setTitle(const QString &title)
   {

      if (title_ == title)
      {
         return;
      }

      title_ = title;
      emit titleChanged();

   }


signals:

   /** Reports a changed title. */
   void titleChanged();


private:

   /** Authoritative title value exposed by the observable property. */
   QString title_;

};
